// The word bank: every word the game can ask for, with a short definition written for this
// game (not copied from any dictionary) and a part of speech. Tier 1 is everyday words,
// tier 2 is words a keen reader knows, tier 3 is words worth learning. A definition is meant
// to point at exactly one word in its round: the distractors share its tier, and its part of
// speech where the bank allows it, so the player has to read, not guess by shape alone.
//
// Shape: { w: the word, d: its definition, p: 'noun' | 'adjective' | 'verb', t: tier 1-3 }.

export const WORDS = [
  // ---- Tier 1: everyday words ----
  { w: 'bridge', d: 'a path built over water or a gap', p: 'noun', t: 1 },
  { w: 'candle', d: 'a stick of wax that burns to give light', p: 'noun', t: 1 },
  { w: 'desert', d: 'a dry land where almost no rain falls', p: 'noun', t: 1 },
  { w: 'eagle', d: 'a large bird of prey with a hooked beak', p: 'noun', t: 1 },
  { w: 'forest', d: 'a large area thick with trees', p: 'noun', t: 1 },
  { w: 'garden', d: 'a piece of ground where flowers grow', p: 'noun', t: 1 },
  { w: 'harbor', d: 'a sheltered place where ships rest', p: 'noun', t: 1 },
  { w: 'island', d: 'a piece of land ringed by water', p: 'noun', t: 1 },
  { w: 'jacket', d: 'a short coat worn over other clothes', p: 'noun', t: 1 },
  { w: 'ladder', d: 'two rails with rungs, for climbing up', p: 'noun', t: 1 },
  { w: 'magnet', d: 'a piece of metal that pulls iron to it', p: 'noun', t: 1 },
  { w: 'needle', d: 'a thin sharp tool used for sewing', p: 'noun', t: 1 },
  { w: 'ocean', d: 'the great sea that covers most of Earth', p: 'noun', t: 1 },
  { w: 'pillow', d: 'a soft cushion to rest your head on', p: 'noun', t: 1 },
  { w: 'queen', d: 'a woman who rules a kingdom', p: 'noun', t: 1 },
  { w: 'river', d: 'a wide stream of water flowing to the sea', p: 'noun', t: 1 },
  { w: 'saddle', d: 'the seat a rider sits on a horse', p: 'noun', t: 1 },
  { w: 'temple', d: 'a building where people go to worship', p: 'noun', t: 1 },
  { w: 'umbrella', d: 'a folding cover held up against rain', p: 'noun', t: 1 },
  { w: 'valley', d: 'low land lying between two hills', p: 'noun', t: 1 },
  { w: 'window', d: 'an opening in a wall that lets light in', p: 'noun', t: 1 },
  { w: 'yarn', d: 'thread spun thick for knitting', p: 'noun', t: 1 },
  { w: 'zipper', d: 'a fastener of two rows of small teeth', p: 'noun', t: 1 },
  { w: 'brave', d: 'not afraid of danger', p: 'adjective', t: 1 },
  { w: 'silent', d: 'making no sound at all', p: 'adjective', t: 1 },
  { w: 'gentle', d: 'soft and kind in the way you touch or speak', p: 'adjective', t: 1 },
  { w: 'rapid', d: 'moving or happening very fast', p: 'adjective', t: 1 },
  { w: 'honest', d: 'telling the truth and not cheating', p: 'adjective', t: 1 },
  { w: 'clever', d: 'quick to learn and good at solving things', p: 'adjective', t: 1 },
  { w: 'narrow', d: 'not wide; with little room across', p: 'adjective', t: 1 },
  { w: 'bitter', d: 'a sharp taste, like strong coffee', p: 'adjective', t: 1 },
  { w: 'frozen', d: 'turned to ice by the cold', p: 'adjective', t: 1 },
  { w: 'golden', d: 'the colour of gold, or made of gold', p: 'adjective', t: 1 },
  { w: 'whisper', d: 'to speak in a very soft, low voice', p: 'verb', t: 1 },
  { w: 'gather', d: 'to bring things together into one place', p: 'verb', t: 1 },
  { w: 'borrow', d: 'to take something to use and give it back', p: 'verb', t: 1 },
  { w: 'vanish', d: 'to disappear suddenly and completely', p: 'verb', t: 1 },
  { w: 'launch', d: 'to send something off, like a rocket', p: 'verb', t: 1 },
  { w: 'repair', d: 'to fix something that is broken', p: 'verb', t: 1 },
  { w: 'swallow', d: 'to take food or drink down your throat', p: 'verb', t: 1 },
  { w: 'wonder', d: 'to ask yourself about something in surprise', p: 'verb', t: 1 },
  { w: 'yawn', d: 'to open your mouth wide when you are tired', p: 'verb', t: 1 },

  // ---- Tier 2: words a keen reader knows ----
  { w: 'anchor', d: 'a heavy hook that holds a ship in place', p: 'noun', t: 2 },
  { w: 'beacon', d: 'a light that warns or guides from far off', p: 'noun', t: 2 },
  { w: 'canyon', d: 'a deep valley with steep rocky sides', p: 'noun', t: 2 },
  { w: 'compass', d: 'a tool whose needle always points north', p: 'noun', t: 2 },
  { w: 'ember', d: 'a small piece of wood still glowing in a fire', p: 'noun', t: 2 },
  { w: 'falcon', d: 'a swift hunting bird with pointed wings', p: 'noun', t: 2 },
  { w: 'glacier', d: 'a slow river of ice sliding down a mountain', p: 'noun', t: 2 },
  { w: 'horizon', d: 'the line where the sky seems to meet the earth', p: 'noun', t: 2 },
  { w: 'lantern', d: 'a lamp with a handle, carried by hand', p: 'noun', t: 2 },
  { w: 'meadow', d: 'a field of grass and wild flowers', p: 'noun', t: 2 },
  { w: 'mirror', d: 'a polished surface that shows your face', p: 'noun', t: 2 },
  { w: 'nectar', d: 'the sweet juice flowers make for bees', p: 'noun', t: 2 },
  { w: 'orchard', d: 'a field planted with fruit trees', p: 'noun', t: 2 },
  { w: 'phantom', d: 'a ghost, or something seen that is not there', p: 'noun', t: 2 },
  { w: 'quarry', d: 'a place where stone is cut from the ground', p: 'noun', t: 2 },
  { w: 'riddle', d: 'a puzzle asked as a question with a hidden answer', p: 'noun', t: 2 },
  { w: 'summit', d: 'the very top of a mountain', p: 'noun', t: 2 },
  { w: 'thunder', d: 'the loud crash that follows lightning', p: 'noun', t: 2 },
  { w: 'velvet', d: 'a soft cloth with a thick short pile', p: 'noun', t: 2 },
  { w: 'willow', d: 'a tree with long thin branches by the water', p: 'noun', t: 2 },
  { w: 'ancient', d: 'very old, from a long time ago', p: 'adjective', t: 2 },
  { w: 'curious', d: 'eager to know or learn about things', p: 'adjective', t: 2 },
  { w: 'daring', d: 'bold enough to take a risk', p: 'adjective', t: 2 },
  { w: 'elegant', d: 'graceful and pleasing in style', p: 'adjective', t: 2 },
  { w: 'fierce', d: 'wild and strong, with a frightening power', p: 'adjective', t: 2 },
  { w: 'fragile', d: 'easy to break, so it must be handled gently', p: 'adjective', t: 2 },
  { w: 'graceful', d: 'moving in a smooth and lovely way', p: 'adjective', t: 2 },
  { w: 'humble', d: 'not proud; modest about what you can do', p: 'adjective', t: 2 },
  { w: 'keen', d: 'sharp and eager, with a strong interest', p: 'adjective', t: 2 },
  { w: 'loyal', d: 'faithful to a friend or a cause', p: 'adjective', t: 2 },
  { w: 'modest', d: 'not showing off what you have or can do', p: 'adjective', t: 2 },
  { w: 'noble', d: 'honest and generous in character', p: 'adjective', t: 2 },
  { w: 'patient', d: 'able to wait calmly without getting angry', p: 'adjective', t: 2 },
  { w: 'restless', d: 'unable to stay still or at peace', p: 'adjective', t: 2 },
  { w: 'sturdy', d: 'strongly built and hard to break', p: 'adjective', t: 2 },
  { w: 'wander', d: 'to walk about with no fixed path', p: 'verb', t: 2 },
  { w: 'discover', d: 'to find something for the first time', p: 'verb', t: 2 },
  { w: 'tremble', d: 'to shake a little from cold or fear', p: 'verb', t: 2 },
  { w: 'sparkle', d: 'to shine with small bright flashes', p: 'verb', t: 2 },
  { w: 'blossom', d: 'to open into flowers', p: 'verb', t: 2 },
  { w: 'conquer', d: 'to defeat in a fight or win over a fear', p: 'verb', t: 2 },
  { w: 'drift', d: 'to be carried slowly by wind or water', p: 'verb', t: 2 },
  { w: 'echo', d: 'a sound that comes back after hitting a wall', p: 'verb', t: 2 },
  { w: 'flutter', d: 'to move lightly and quickly, like wings', p: 'verb', t: 2 },
  { w: 'glimmer', d: 'to shine faintly, as if far away', p: 'verb', t: 2 },

  // ---- Tier 3: words worth learning ----
  { w: 'labyrinth', d: 'a maze of winding paths that is hard to leave', p: 'noun', t: 3 },
  { w: 'mirage', d: 'a false sight of water on hot ground', p: 'noun', t: 3 },
  { w: 'odyssey', d: 'a long journey full of strange events', p: 'noun', t: 3 },
  { w: 'paradox', d: 'a statement that seems false yet may be true', p: 'noun', t: 3 },
  { w: 'quasar', d: 'a far, bright heart of a young galaxy', p: 'noun', t: 3 },
  { w: 'relic', d: 'an old object kept because of its past', p: 'noun', t: 3 },
  { w: 'solstice', d: 'the day of the longest or shortest light', p: 'noun', t: 3 },
  { w: 'tapestry', d: 'a cloth picture woven from coloured thread', p: 'noun', t: 3 },
  { w: 'utopia', d: 'an imagined place where all is perfect', p: 'noun', t: 3 },
  { w: 'vortex', d: 'a spinning whirl of water or air', p: 'noun', t: 3 },
  { w: 'zenith', d: 'the highest point, straight above you', p: 'noun', t: 3 },
  { w: 'abyss', d: 'a bottomless deep, dark and frightening', p: 'noun', t: 3 },
  { w: 'cipher', d: 'a secret way of writing that hides meaning', p: 'noun', t: 3 },
  { w: 'eclipse', d: 'the sun or moon hidden behind another body', p: 'noun', t: 3 },
  { w: 'fortress', d: 'a strong building made to keep attackers out', p: 'noun', t: 3 },
  { w: 'elusive', d: 'hard to catch, find or remember', p: 'adjective', t: 3 },
  { w: 'fervent', d: 'full of strong, warm feeling', p: 'adjective', t: 3 },
  { w: 'gilded', d: 'covered thinly with gold', p: 'adjective', t: 3 },
  { w: 'haunting', d: 'beautiful in a way that stays in your mind', p: 'adjective', t: 3 },
  { w: 'immense', d: 'so large it is hard to measure', p: 'adjective', t: 3 },
  { w: 'jubilant', d: 'full of joy after a great success', p: 'adjective', t: 3 },
  { w: 'luminous', d: 'giving off a soft, clear light', p: 'adjective', t: 3 },
  { w: 'melancholy', d: 'a quiet, gentle sadness', p: 'adjective', t: 3 },
  { w: 'obscure', d: 'hard to see or to understand', p: 'adjective', t: 3 },
  { w: 'pristine', d: 'fresh and untouched, as if brand new', p: 'adjective', t: 3 },
  { w: 'radiant', d: 'shining brightly with light or joy', p: 'adjective', t: 3 },
  { w: 'serene', d: 'calm, still and untroubled', p: 'adjective', t: 3 },
  { w: 'tranquil', d: 'quiet and peaceful, with nothing to disturb it', p: 'adjective', t: 3 },
  { w: 'vivid', d: 'bright and clear, as if alive', p: 'adjective', t: 3 },
  { w: 'wistful', d: 'sadly wishing for something lost or far away', p: 'adjective', t: 3 },
  { w: 'unravel', d: 'to undo a knot, or to solve a mystery', p: 'verb', t: 3 },
  { w: 'beckon', d: 'to call someone nearer with a wave or nod', p: 'verb', t: 3 },
  { w: 'cherish', d: 'to hold something dear and care for it', p: 'verb', t: 3 },
  { w: 'dazzle', d: 'to blind with bright light, or to amaze', p: 'verb', t: 3 },
  { w: 'embark', d: 'to step aboard a ship, or to begin a venture', p: 'verb', t: 3 },
  { w: 'flourish', d: 'to grow strong and do well', p: 'verb', t: 3 },
  { w: 'hover', d: 'to hang in the air without moving on', p: 'verb', t: 3 },
  { w: 'ignite', d: 'to catch fire, or to set something alight', p: 'verb', t: 3 },
  { w: 'linger', d: 'to stay on longer than you need to', p: 'verb', t: 3 },
  { w: 'ponder', d: 'to think about something slowly and deeply', p: 'verb', t: 3 },
];

/** Tiers the current level draws its target words from. */
export function tiersForLevel(level) {
  if (level <= 2) return [1];
  if (level <= 4) return [1, 2];
  if (level <= 6) return [2];
  if (level <= 8) return [2, 3];
  return [3];
}

/** How many distractors fall beside the target at this level (2 to 4). */
export function distractorCount(level) {
  return Math.min(4, 2 + Math.floor((level - 1) / 2));
}

/**
 * Pick the next round: a target word from the level's tiers, skipping the recent ones,
 * and distractors from the same tier, same part of speech where the bank allows it.
 * Returns { target, distractors } with the distractors shuffled.
 */
export function dealRound(random, level, recent) {
  const tiers = tiersForLevel(level);
  const pool = WORDS.filter((entry) => tiers.includes(entry.t));
  const fresh = pool.filter((entry) => !recent.includes(entry.w));
  const choices = fresh.length > 0 ? fresh : pool;
  const target = choices[Math.floor(random() * choices.length)];
  const sameSpeech = pool.filter((entry) => entry.w !== target.w && entry.p === target.p);
  const others = sameSpeech.length >= distractorCount(level) ? sameSpeech : pool.filter((entry) => entry.w !== target.w);
  const picked = [];
  const taken = new Set();
  while (picked.length < distractorCount(level) && picked.length < others.length) {
    const candidate = others[Math.floor(random() * others.length)];
    if (taken.has(candidate.w)) continue;
    taken.add(candidate.w);
    picked.push(candidate);
  }
  // Shuffle the distractors so their fall order never gives the target away.
  for (let i = picked.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return { target, distractors: picked };
}
