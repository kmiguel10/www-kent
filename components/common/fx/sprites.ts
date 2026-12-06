import type { PageSlug } from '@/lib/types/site';

// -----------------------------------------------------------------------------
// Original pixel sprites for the wallpaper — one motif per page.
// Each sprite has a rest frame and an "active" frame shown near the cursor.
// `X` = pixel. Rows may differ in length; missing cells are empty.
// -----------------------------------------------------------------------------

export type Sprite = { frames: [string[], string[]] };

/** Runner mid-stride ↔ passing (fitness). */
const RUNNER: Sprite = {
  frames: [
    [
      '.....XX...',
      '.....XX...',
      '....XXXX..',
      '...X.XX.X.',
      '..X..XX...',
      '.....XX...',
      '....X..X..',
      '...X....X.',
      '..X......X',
      '.X........',
    ],
    [
      '.....XX...',
      '.....XX...',
      '....XXX...',
      '....XXXX..',
      '...X.XX...',
      '.....XX...',
      '.....XX...',
      '.....X.X..',
      '....X..X..',
      '....X.....',
    ],
  ],
};

/** Terminal prompt `>_` whose cursor blinks (resume). */
const PROMPT: Sprite = {
  frames: [
    ['X.........', '.X........', '..X.......', '.X........', 'X...XXXXX.'],
    ['X.........', '.X........', '..X.......', '.X........', 'X.........'],
  ],
};

/** ECG trace that beats (Athlete OS). */
const PULSE: Sprite = {
  frames: [
    ['.............', '..............', '.............', 'XXXXXXXXXXXXX', '.............'],
    ['......X......', '.....X.X.....', '.....X.X.....', 'XXXXX...X.XXX', '.........X...'],
  ],
};

/** Building blocks; a third block lands on top (projects). */
const BLOCKS: Sprite = {
  frames: [
    [
      '..........',
      '..........',
      '..........',
      '..........',
      '..........',
      'XXXX.XXXX.',
      'X..X.X..X.',
      'XXXX.XXXX.',
    ],
    [
      '..XXXX....',
      '..X..X....',
      '..XXXX....',
      '..........',
      '..........',
      'XXXX.XXXX.',
      'X..X.X..X.',
      'XXXX.XXXX.',
    ],
  ],
};

/** Rolling wave (about — "by the water"). */
const WAVE: Sprite = {
  frames: [
    ['..XX....XX..', '.X..X..X..X.', 'X....XX....X'],
    ['XX....XX....', '..X..X..X..X', '...XX....XX.'],
  ],
};

/** Pencil that writes a line (blog). */
const PENCIL: Sprite = {
  frames: [
    [
      '......XX',
      '.....X.X',
      '....X.X.',
      '...X.X..',
      '..X.X...',
      '.XXX....',
      'XX......',
      '........',
    ],
    [
      '......XX',
      '.....X.X',
      '....X.X.',
      '...X.X..',
      '..X.X...',
      '.XXX....',
      'XX......',
      'X.XX.XXX',
    ],
  ],
};

/** Ghost whose hem wiggles (404 / error). */
const GHOST: Sprite = {
  frames: [
    ['..XXXX..', '.XXXXXX.', 'XX.XX.XX', 'XXXXXXXX', 'XXXXXXXX', 'X.XX.XX.'],
    ['..XXXX..', '.XXXXXX.', 'X.XX.XXX', 'XXXXXXXX', 'XXXXXXXX', '.XX.XX.X'],
  ],
};

/** Color swatches that shuffle (design docs). */
const SWATCH: Sprite = {
  frames: [
    ['XXX.XXX.XXX', 'XXX.X.X.XXX', 'XXX.XXX.XXX'],
    ['XXX.XXX.XXX', 'X.X.XXX.X.X', 'XXX.XXX.XXX'],
  ],
};

export const SPRITES = { RUNNER, PROMPT, PULSE, BLOCKS, WAVE, PENCIL, GHOST, SWATCH };

/** Home mixes every motif — it's the index of the whole site. */
export const HOME_MIX: Sprite[] = [PROMPT, BLOCKS, WAVE, PENCIL, RUNNER, PULSE];

export const spritesForPage = (slug?: PageSlug | string): Sprite[] => {
  if (!slug) return [GHOST];
  if (slug === '/') return HOME_MIX;
  if (slug.startsWith('/resume')) return [PROMPT];
  if (slug.startsWith('/projects')) return [BLOCKS];
  if (slug.startsWith('/about')) return [WAVE];
  if (slug.startsWith('/blog')) return [PENCIL];
  if (slug.startsWith('/fitness')) return [RUNNER];
  if (slug.startsWith('/athlete-os')) return [PULSE];
  if (slug.startsWith('/design')) return [SWATCH];
  return [GHOST];
};
