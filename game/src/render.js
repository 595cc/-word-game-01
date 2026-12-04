// Drawing only: the world's state and the current screen in, pixels out. The 1280x720 playfield
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// colours, rounded word chips and canvas text for the banner, the HUD and the panels. The
// definition banner stays on screen through every moment of play, so a still picture of the
// game still shows what the player is asked to do.
import { CATCHER, FIELD, FONT, LIVES, PALETTE } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const BANNER = { x: 24, y: 12, width: FIELD.width - 48, height: 84 };
const HUD_Y = 116;
const PANEL = { width: 640, top: 118, line: 32, bottom: 64 };

function cachedLabel(prefix) {
  let value = -1;
  let text = '';
  return function label(next) {
    if (next !== value) {
      value = next;
      text = prefix + next;
    }
    return text;
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const scoreLabel = cachedLabel('Score ');
  const levelLabel = cachedLabel('Level ');
  const roundLabel = cachedLabel('Round ');
  const finalLabel = cachedLabel('Score ');
  const bestLabel = cachedLabel('Best ');
  const caughtLabel = cachedLabel('Words caught ');
  const accuracyLabel = cachedLabel('Right first time ');

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  /** Convert a client x (pixels on the page) into a field x (0..1280). */
  function toFieldX(clientX) {
    const rect = canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * FIELD.width;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align, weight) {
    const key = `${weight || 400}:${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight || 400} ${size}px ${FONT}`);
    context.font = fonts.get(key);
    context.fillStyle = color;
    context.textAlign = align;
    context.fillText(value, x, y);
  }

  function roundRect(x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + width - r, y);
    context.arcTo(x + width, y, x + width, y + r, r);
    context.lineTo(x + width, y + height - r);
    context.arcTo(x + width, y + height, x + width - r, y + height, r);
    context.lineTo(x + r, y + height);
    context.arcTo(x, y + height, x, y + height - r, r);
    context.lineTo(x, y + r);
    context.arcTo(x, y, x + r, y, r);
    context.closePath();
  }

  function heart(x, y, size, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, y + size * 0.35);
    context.bezierCurveTo(x - size * 0.55, y - size * 0.25, x - size * 0.28, y - size * 0.75, x, y - size * 0.2);
    context.bezierCurveTo(x + size * 0.28, y - size * 0.75, x + size * 0.55, y - size * 0.25, x, y + size * 0.35);
    context.closePath();
    context.fill();
  }

  function drawBanner(state) {
    roundRect(BANNER.x, BANNER.y, BANNER.width, BANNER.height, 14);
    context.fillStyle = PALETTE.banner;
    context.fill();
    context.strokeStyle = PALETTE.bannerEdge;
    context.lineWidth = 2;
    context.stroke();
    context.textBaseline = 'alphabetic';
    text('CATCH THE WORD THAT MEANS', FIELD.width / 2, BANNER.y + 28, 17, PALETTE.gold, 'center', 700);
    text(`“${state.definition}”`, FIELD.width / 2, BANNER.y + 66, 32, PALETTE.text, 'center', 700);
  }

  function drawField(state) {
    context.fillStyle = PALETTE.sky;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    context.fillStyle = PALETTE.skyBand;
    for (let band = 0; band < 6; band += 1) {
      context.fillRect(0, 120 + band * 92, FIELD.width, 2);
    }
    context.fillStyle = PALETTE.ground;
    context.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
    context.fillStyle = PALETTE.groundLine;
    context.fillRect(0, FIELD.groundY, FIELD.width, 3);

    for (let index = 0; index < state.chips.length; index += 1) {
      const chip = state.chips[index];
      if (!chip.active) continue;
      roundRect(chip.x, chip.y, chip.width, chip.height, 12);
      context.fillStyle = PALETTE.chip;
      context.fill();
      context.strokeStyle = PALETTE.chipEdge;
      context.lineWidth = 2;
      context.stroke();
      const word = chip.word.w;
      const size = Math.min(26, (chip.width - 24) / (word.length * 0.62));
      context.textBaseline = 'middle';
      text(word, chip.x + chip.width / 2, chip.y + chip.height / 2 + 1, size, PALETTE.chipText, 'center', 700);
    }

    // The net: a rim across the top and a woven basket beneath it.
    const catcher = state.catcher;
    if (catcher.invulnerable === 0 || Math.floor(catcher.invulnerable * 10) % 2 === 1) {
      const rimY = catcher.y;
      const rim = CATCHER.rim;
      context.fillStyle = PALETTE.catcherRim;
      roundRect(catcher.x - 4, rimY, catcher.width + 8, rim, 6);
      context.fill();
      context.fillStyle = PALETTE.catcher;
      context.beginPath();
      context.moveTo(catcher.x + 8, rimY + rim);
      context.lineTo(catcher.x + catcher.width - 8, rimY + rim);
      context.lineTo(catcher.x + catcher.width - 26, rimY + catcher.height);
      context.lineTo(catcher.x + 26, rimY + catcher.height);
      context.closePath();
      context.fill();
      context.strokeStyle = PALETTE.catcherRim;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(catcher.x + catcher.width * 0.33, rimY + rim);
      context.lineTo(catcher.x + catcher.width * 0.42, rimY + catcher.height);
      context.moveTo(catcher.x + catcher.width * 0.66, rimY + rim);
      context.lineTo(catcher.x + catcher.width * 0.58, rimY + catcher.height);
      context.stroke();
    }
  }

  function drawHud(state) {
    context.textBaseline = 'top';
    text(scoreLabel(state.score), 24, HUD_Y, 26, PALETTE.text, 'left', 700);
    if (state.streak >= 2) text(`Streak ×${state.streak}`, 24, HUD_Y + 34, 20, PALETTE.gold, 'left', 700);
    text(`${roundLabel(state.round)}  ·  ${levelLabel(state.level)}`, FIELD.width / 2, HUD_Y, 26, PALETTE.muted, 'center');
    const heartsWidth = LIVES * 30 + (LIVES - 1) * 8;
    const firstHeart = FIELD.width - 24 - heartsWidth;
    text('Lives', firstHeart - 14, HUD_Y, 26, PALETTE.muted, 'right');
    for (let life = 0; life < LIVES; life += 1) {
      heart(firstHeart + life * 38 + 12, HUD_Y + 22, 26, life < state.lives ? PALETTE.heart : PALETTE.heartEmpty);
    }
  }

  function drawFeedback(state) {
    if (state.feedbackTimer <= 0 || state.feedback === '') return;
    const alpha = Math.min(1, state.feedbackTimer);
    context.save();
    context.globalAlpha = alpha;
    // A dark pill behind the words, so the message reads even over a falling chip.
    context.font = `700 34px ${FONT}`;
    const width = context.measureText(state.feedback).width;
    roundRect(FIELD.width / 2 - width / 2 - 26, 330 - 30, width + 52, 60, 16);
    context.fillStyle = PALETTE.banner;
    context.fill();
    context.textBaseline = 'middle';
    text(state.feedback, FIELD.width / 2, 330, 34, state.feedbackKind === 'right' ? PALETTE.chipRight : PALETTE.chipWrong, 'center', 700);
    context.restore();
  }

  function drawPanel(title, lines, prompt) {
    const height = PANEL.top + lines.length * PANEL.line + PANEL.bottom;
    const x = (FIELD.width - PANEL.width) / 2;
    const y = (FIELD.height - height) / 2;
    roundRect(x, y, PANEL.width, height, 18);
    context.fillStyle = PALETTE.banner;
    context.fill();
    context.strokeStyle = PALETTE.bannerEdge;
    context.lineWidth = 2;
    context.stroke();
    context.textBaseline = 'alphabetic';
    text(title, FIELD.width / 2, y + 74, 46, PALETTE.text, 'center', 700);
    for (let index = 0; index < lines.length; index += 1) {
      text(lines[index], FIELD.width / 2, y + PANEL.top + index * PANEL.line, 21, PALETTE.muted, 'center');
    }
    text(prompt, FIELD.width / 2, y + height - 36, 23, PALETTE.gold, 'center', 700);
  }

  const TITLE_LINES = [
    'Read the meaning at the top of the screen.',
    'Move the net with ← → or A D, or with the mouse.',
    'Catch the word that matches the meaning.',
    'A wrong catch costs a life — you have 3.',
    'Streaks earn bonus points. Words get harder as you climb.',
    '',
  ];
  const PAUSED_LINES = ['The words will wait for you.'];
  const OVER_LINES = ['', '', '', ''];

  /** Paint one frame: the field, the banner and the HUD, then a panel for the screen. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    drawField(state);
    drawBanner(state);
    if (screen === SCREEN_TITLE) {
      TITLE_LINES[5] = bestLabel(best);
      drawPanel('Word Catch', TITLE_LINES, 'Press Space or click to start');
      return;
    }
    drawHud(state);
    drawFeedback(state);
    if (screen === SCREEN_PAUSED) drawPanel('Paused', PAUSED_LINES, 'Press P to resume');
    else if (screen === SCREEN_OVER) {
      const attempts = state.caught + state.wrong;
      const accuracy = attempts === 0 ? 100 : Math.round((state.caught / attempts) * 100);
      OVER_LINES[0] = finalLabel(state.score);
      OVER_LINES[1] = bestLabel(best);
      OVER_LINES[2] = caughtLabel(state.caught);
      OVER_LINES[3] = accuracyLabel(`${accuracy}%`);
      drawPanel('Game over', OVER_LINES, 'Press Space or click to play again');
    }
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, toFieldX };
}
