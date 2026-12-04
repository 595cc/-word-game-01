// The game's rules and state, with no drawing and no browser in it: the player's net, the
// pool of falling words, rounds, scoring, streaks, lives and levels. step() advances one
// fixed step and returns what happened as bit flags, so the caller can react without the
// world knowing about screens or sound. Nothing here allocates after createWorld returns.
//
// How a round works: one definition is shown, and its word falls with a few distractors.
// Catch the word that matches the meaning and the round ends: points, a longer streak, and a
// new definition. Catch a wrong word and a life is gone, the streak breaks, and the net is
// safe for a moment. A word that reaches the ground simply falls again: the only way to lose
// a life is to catch the wrong word, so reading beats rushing.

import { CATCHER, FALL, FIELD, LEVEL, LIVES, POOL_SIZE, RECENT_TARGETS, SCORE, WRONG } from './config.js';
import { dealRound } from './words.js';

export const EVENT_RIGHT = 1;
export const EVENT_WRONG = 2;
export const EVENT_OVER = 4;
export const EVENT_LEVEL = 8;

function overlaps(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function createWorld(random) {
  const catcher = { x: 0, y: FIELD.groundY - CATCHER.height, width: CATCHER.width, height: CATCHER.height, invulnerable: 0 };
  const chips = [];
  for (let index = 0; index < POOL_SIZE; index += 1) {
    chips.push({ active: false, isTarget: false, word: null, x: 0, y: 0, width: 0, height: 0, speed: 0, fallen: false });
  }
  const state = {
    catcher, chips,
    score: 0, lives: LIVES, level: 1, streak: 0, bestStreak: 0,
    caught: 0, wrong: 0, round: 1,
    target: null, definition: '', spawnTimer: 0, spawnQueue: 0,
    pending: [], pendingTarget: false,
    roundPause: 0, feedback: '', feedbackKind: '', feedbackTimer: 0,
  };
  const recent = [];

  function chipWidth(word) {
    return Math.max(96, word.length * 17 + 44);
  }

  function freeChip() {
    for (let index = 0; index < chips.length; index += 1) if (!chips[index].active) return chips[index];
    return null;
  }

  function fallSpeed() {
    return FALL.speed + FALL.speedPerLevel * (state.level - 1) + random() * FALL.speedJitter;
  }

  function spawnChip(word, isTarget) {
    const chip = freeChip();
    if (chip === null) return;
    chip.active = true;
    chip.isTarget = isTarget;
    chip.word = word;
    chip.width = chipWidth(word.w);
    chip.height = 46;
    chip.x = random() * (FIELD.width - chip.width);
    chip.y = FALL.spawnY;
    chip.speed = fallSpeed();
    chip.fallen = false;
  }

  /** Deal a fresh round: a new definition and its words, falling one by one. Words left over
   * from the old round are cleared, so every falling word belongs to the meaning on screen. */
  function newRound() {
    for (const chip of chips) chip.active = false;
    const deal = dealRound(random, state.level, recent);
    state.target = deal.target;
    state.definition = deal.target.d;
    recent.push(deal.target.w);
    if (recent.length > RECENT_TARGETS) recent.shift();
    // The target falls first, then the distractors, one at a time.
    state.spawnQueue = 1 + deal.distractors.length;
    state.spawnTimer = 0.15;
    state.pending = [deal.target, ...deal.distractors];
    state.pendingTarget = true;
  }

  function reset() {
    catcher.x = (FIELD.width - catcher.width) / 2;
    catcher.invulnerable = 0;
    for (const chip of chips) chip.active = false;
    state.score = 0;
    state.lives = LIVES;
    state.level = 1;
    state.streak = 0;
    state.bestStreak = 0;
    state.caught = 0;
    state.wrong = 0;
    state.round = 1;
    state.spawnTimer = 0;
    state.spawnQueue = 0;
    state.roundPause = 0;
    state.feedback = '';
    state.feedbackKind = '';
    state.feedbackTimer = 0;
    recent.length = 0;
    newRound();
  }

  function fallInterval() {
    return Math.max(FALL.minInterval, FALL.interval * FALL.intervalScale ** (state.level - 1));
  }

  function pointsForCatch() {
    const streakBonus = Math.min(SCORE.streakCap, SCORE.streakStep * (state.streak - 1));
    return SCORE.base + streakBonus + state.level;
  }

  /**
   * One fixed step. `direction` is -1, 0 or 1 (left, still, right). With `harmless` set (the
   * title screen's backdrop) words fall but nothing is caught and nothing scores.
   */
  function step(dt, direction, harmless) {
    let events = 0;
    catcher.x = Math.min(FIELD.width - catcher.width, Math.max(0, catcher.x + direction * CATCHER.speed * dt));
    if (catcher.invulnerable > 0) catcher.invulnerable = Math.max(0, catcher.invulnerable - dt);
    if (state.feedbackTimer > 0) state.feedbackTimer = Math.max(0, state.feedbackTimer - dt);
    if (state.roundPause > 0) {
      state.roundPause = Math.max(0, state.roundPause - dt);
      if (state.roundPause === 0 && state.lives > 0) {
        state.round += 1;
        newRound();
      }
      return events;
    }

    state.spawnTimer -= dt;
    if (state.spawnQueue > 0 && state.spawnTimer <= 0) {
      const next = state.pending.shift();
      spawnChip(next, state.pendingTarget);
      state.pendingTarget = false;
      state.spawnQueue -= 1;
      state.spawnTimer += fallInterval();
    }

    for (let index = 0; index < chips.length; index += 1) {
      const chip = chips[index];
      if (!chip.active) continue;
      chip.y += chip.speed * dt;
      if (chip.y > FIELD.groundY) {
        // A word that reaches the ground falls again: only a wrong catch costs a life.
        chip.active = false;
        if (chip.isTarget && !harmless) {
          chip.fallen = true;
          spawnChip(chip.word, true);
        }
        continue;
      }
      if (harmless || !overlaps(chip, catcher)) continue;
      if (chip.isTarget) {
        chip.active = false;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        const gained = pointsForCatch();
        state.score += gained;
        state.caught += 1;
        state.feedback = `Correct! ${chip.word.w} +${gained}`;
        state.feedbackKind = 'right';
        state.feedbackTimer = 1.4;
        state.roundPause = WRONG.pauseAfterCatch;
        events |= EVENT_RIGHT;
        const nextLevel = Math.min(LEVEL.max, 1 + Math.floor(state.caught / LEVEL.catchesPerLevel));
        if (nextLevel > state.level) {
          state.level = nextLevel;
          events |= EVENT_LEVEL;
        }
      } else if (catcher.invulnerable === 0) {
        chip.active = false;
        state.lives -= 1;
        state.wrong += 1;
        state.streak = 0;
        catcher.invulnerable = WRONG.invulnerable;
        state.feedback = `Not that one — that was ${chip.word.w}`;
        state.feedbackKind = 'wrong';
        state.feedbackTimer = 1.4;
        events |= EVENT_WRONG;
        if (state.lives === 0) {
          events |= EVENT_OVER;
          break;
        }
      }
    }
    return events;
  }

  /** Move the net straight to a pointer position (mouse or touch), in field coordinates. */
  function setCatcherX(centreX) {
    catcher.x = Math.min(FIELD.width - catcher.width, Math.max(0, centreX - catcher.width / 2));
  }

  reset();
  return { state, reset, step, setCatcherX };
}
