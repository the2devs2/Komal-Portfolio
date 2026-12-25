// Self-initiated CONCEPT projects (invented brands). Swap them for real client work when ready.
// `mark` is SVG drawn in a 200x200 box; `currentColor` picks up the foreground colour.
export const projects = [
  {
    slug: 'solstice-coffee', name: 'Solstice Coffee', category: 'Café identity', bg: '#2b1a12', fg: '#ffb561',
    summary: 'A rising-sun mark for a slow-morning coffee roaster.',
    brief: 'An imagined roastery that opens at sunrise and wants to feel warm, unhurried and local.',
    idea: 'A half sun sits on three lines that read as both a horizon and rising steam.',
    system: 'Roasted brown and apricot, a rounded display face and a repeating horizon pattern for bags and cups.',
    mark: '<path d="M40 112a60 60 0 0 1 120 0z" fill="currentColor"/><g stroke="currentColor" stroke-width="10" stroke-linecap="round"><path d="M32 132h136M52 154h96M76 176h48"/></g>',
  },
  {
    slug: 'nimbus-cloud', name: 'Nimbus', category: 'Tech startup logo', bg: '#141c4a', fg: '#9db4ff',
    summary: 'Three circles and a baseline form a calm, geometric cloud.',
    brief: 'An imagined cloud-backup startup that needs to look dependable without looking corporate.',
    idea: 'The cloud is built only from circles on one grid, so it stays crisp at any size.',
    system: 'Deep indigo and periwinkle, a clean sans and circle-based illustrations.',
    mark: '<path d="M55 145a35 35 0 0 1-2-70 48 48 0 0 1 92-6 38 38 0 0 1 5 76z" fill="none" stroke="currentColor" stroke-width="12" stroke-linejoin="round"/><circle cx="100" cy="112" r="11" fill="currentColor"/>',
  },
  {
    slug: 'fernwell-studio', name: 'Fernwell', category: 'Wellness branding', bg: '#10291f', fg: '#b9f27c',
    summary: 'A leaf that unfolds from a single continuous rhythm.',
    brief: 'An imagined yoga and wellness studio that wants to feel grown, not manufactured.',
    idea: 'Paired leaves widen and narrow like a slow breath along one stem.',
    system: 'Forest and new-leaf green, generous spacing and soft organic crops.',
    mark: '<path d="M100 180V38" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path fill="currentColor" d="M100 62C76 58 68 42 68 26c22 2 32 16 32 36zm0 0c24-4 32-20 32-36-22 2-32 16-32 36zm0 50c-34-2-50-22-52-44 32-2 50 16 52 44zm0 0c34-2 50-22 52-44-32-2-50 16-52 44zm0 48c-28 0-44-16-48-36 28-2 46 12 48 36zm0 0c28 0 44-16 48-36-28-2-46 12-48 36z"/>',
  },
  {
    slug: 'vermilion-press', name: 'Vermilion Press', category: 'Publisher monogram', bg: '#ff5a36', fg: '#1a0d09',
    summary: 'A V that opens like the pages of a book.',
    brief: 'An imagined independent publisher looking for a spine mark that reads at a few millimetres.',
    idea: 'Two mirrored pages meet at the gutter and make the letter V.',
    system: 'Vermilion and ink, a sharp serif for titles and a strict spine grid.',
    mark: '<path fill="currentColor" d="M28 40l66 24v106L28 70zm144 0l-66 24v106l66-100z"/>',
  },
  {
    slug: 'orbit-kids', name: 'Orbit Kids', category: 'Education brand', bg: '#3a1d63', fg: '#ffd84d',
    summary: 'A playful planet that doubles as a friendly face.',
    brief: 'An imagined after-school science club for curious children.',
    idea: 'A tilted ring turns a planet into a grin, with a small moon as a spark of curiosity.',
    system: 'Grape and sunflower, chunky type and sticker-style badges.',
    mark: '<circle cx="100" cy="100" r="48" fill="currentColor"/><ellipse cx="100" cy="108" rx="84" ry="28" fill="none" stroke="currentColor" stroke-width="9" transform="rotate(-18 100 108)"/><circle cx="164" cy="42" r="13" fill="currentColor"/>',
  },
  {
    slug: 'loom-and-co', name: 'Loom & Co', category: 'Fashion label', bg: '#eae3d6', fg: '#1d1b22',
    summary: 'Interlaced bars for a handwoven clothing label.',
    brief: 'An imagined slow-fashion label working with handloom weavers.',
    idea: 'Warp and weft cross over and under to build a square seal.',
    system: 'Undyed cream and charcoal, woven labels and a quiet, wide wordmark.',
    mark: '<g fill="none" stroke="currentColor" stroke-width="18"><path d="M70 30v58M70 112v58M130 30v28M130 82v88M30 70h28M82 70h88M30 130h58M112 130h58"/></g>',
  },
];
