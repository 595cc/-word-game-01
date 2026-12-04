// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, groundY: 656 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const CATCHER = {
  width: 150,
  height: 34,
  speed: 620,
  rim: 10,
};

export const LIVES = 3;

/** Falling words: how fast they drop, how often a new one joins the fall. Words appear just
 * below the banner and the HUD, never behind them, so the meaning and the score stay readable. */
export const FALL = {
  spawnY: 156,
  speed: 120,
  speedPerLevel: 16,
  speedJitter: 45,
  interval: 0.85,
  intervalScale: 0.93,
  minInterval: 0.45,
};

/** Points for a right catch: a flat base, a streak bonus, and one per level. */
export const SCORE = {
  base: 10,
  streakStep: 2,
  streakCap: 20,
};

/** A wrong catch costs a life; the catcher then ignores words briefly. */
export const WRONG = {
  invulnerable: 1.2,
  pauseAfterCatch: 0.55,
};

/** Catches per level, and the last level: speeds and counts stop growing there. */
export const LEVEL = { catchesPerLevel: 5, max: 12 };

/** How many falling words can exist at once; the pool is allocated once, at boot. */
export const POOL_SIZE = 48;

/** Words remembered so the same target never comes back at once. */
export const RECENT_TARGETS = 8;

export const PALETTE = {
  backdrop: '#101820',
  sky: '#16222e',
  skyBand: '#1b2c3d',
  ground: '#24344a',
  groundLine: '#31465f',
  catcher: '#ffb454',
  catcherRim: '#ffd28a',
  chip: '#f7f1de',
  chipEdge: '#d8cdb2',
  chipText: '#1d2733',
  chipRight: '#2fae6e',
  chipWrong: '#e5534b',
  banner: '#1e2f42',
  bannerEdge: '#33506b',
  text: '#f2f5f7',
  muted: '#9fb0c0',
  gold: '#ffd166',
  heart: '#ff6b81',
  heartEmpty: '#3a4b5e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-catch.best';
