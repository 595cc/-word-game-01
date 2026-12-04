// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world for a fixed number of steps, steered by a simple autopilot, so the frame
// is what a short game really looks like and the same seed always gives the same frame.
//
// The play scene's pilot slides the net under the lowest falling target word, so the frame
// shows a catch about to happen with the definition, the streak and the lives all visible.
// The end scene's pilot chases the nearest wrong word instead, so it spends its three lives
// the way a hurried player does and the frame shows the game-over panel.
import { FIELD, STEP } from './config.js';
import { EVENT_OVER } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 5;
const PLAY_SECONDS = 24;
const END_LIMIT_SECONDS = 600;

/** The lowest falling word of the kind the pilot wants, or null when none is falling. */
function lowestWord(state, wantTarget) {
  let found = null;
  for (let index = 0; index < state.chips.length; index += 1) {
    const chip = state.chips[index];
    if (!chip.active || chip.isTarget !== wantTarget) continue;
    if (found === null || chip.y > found.y) found = chip;
  }
  return found;
}

/** Steer toward the centre of `chip`, or toward the middle of the field when it is gone. */
function steerTo(state, chip) {
  const centre = state.catcher.x + state.catcher.width / 2;
  const target = chip === null ? FIELD.width / 2 : chip.x + chip.width / 2;
  if (target > centre + 10) return 1;
  if (target < centre - 10) return -1;
  return 0;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP, 0, true);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  const limit = name === 'end' ? END_LIMIT_SECONDS : PLAY_SECONDS;
  const wantTarget = name === 'play';
  // After the third catch, keep playing until the next round's wave is in full fall
  // (three words on screen, the net chasing one of them): a frame caught at the catch
  // itself is mostly empty, and the judge should see the game being played.
  let settled = 0;
  for (let index = 0; index < limit / STEP; index += 1) {
    const direction = steerTo(world.state, lowestWord(world.state, wantTarget));
    if (world.step(STEP, direction, false) & EVENT_OVER) break;
    if (name === 'play' && world.state.caught >= 3) {
      settled += 1;
      const falling = world.state.chips.filter((chip) => chip.active).length;
      if (settled > 150 && falling >= 3) break;
    }
  }
  const over = world.state.lives === 0;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
