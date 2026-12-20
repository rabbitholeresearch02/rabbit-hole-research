const crescent = 'M56 22a26 26 0 0 1-30 36a30 30 0 0 0 30-36z';

export type Gallery = {
  slug: string;
  no: string;
  name: string;
  short: string;
  topic: string;
  line: string;
  intro: string;
  icon: { line: string; shade: string };
};

export const galleries: Gallery[] = [
  {
    slug: 'movies-and-series', no: 'I', name: 'Behind the Screen', short: 'Behind the Screen', topic: 'Movies & Series',
    line: 'What the screen gets right, and wrong',
    intro: 'Films and series, examined: the business behind them, the science inside them, and the stories they tell about us.',
    icon: { line: 'M32 6a26 26 0 1 0 .01 0M32 27a5 5 0 1 0 .01 0M32 10a7 7 0 1 0 .01 0M32 40a7 7 0 1 0 .01 0M15 25a7 7 0 1 0 .01 0M49 25a7 7 0 1 0 .01 0', shade: crescent },
  },
  {
    slug: 'myth', no: 'II', name: 'Myths Decoded', short: 'Myths Decoded', topic: 'Myth & Legend',
    line: 'Old stories and their surprising roots',
    intro: 'Gods, floods, heroes and monsters: where the great stories came from, and why they keep coming back.',
    icon: { line: 'M32 8a24 24 0 1 1-17 7M15 15l-1 9 8-3M32 14a18 18 0 1 0 .01 0', shade: 'M32 8a24 24 0 1 1-.01 0zM32 14a18 18 0 1 0 .01 0z' },
  },
  {
    slug: 'history', no: 'III', name: 'History, Rechecked', short: 'History, Rechecked', topic: 'History',
    line: 'What happened, and how we know',
    intro: 'The past, reconstructed from evidence, and the detective work it takes to tell what really happened.',
    icon: { line: 'M16 6h32M16 58h32M20 6c0 14 12 18 12 26s-12 12-12 26M44 6c0 14-12 18-12 26s12 12 12 26', shade: 'M22 58c2-8 7-12 10-14 3 2 8 6 10 14zM24 14h16c-2 5-5 8-8 10-3-2-6-5-8-10z' },
  },
  {
    slug: 'concepts', no: 'IV', name: 'Ideas, Unpacked', short: 'Ideas, Unpacked', topic: 'Psychology, philosophy & big ideas',
    line: 'How we think, and what we believe',
    intro: 'Big ideas from psychology, philosophy and beyond: how we think, what we believe, and the concepts that quietly shape the world, taken apart and examined.',
    icon: { line: 'M24 60V50c-8-4-12-11-12-20C12 16 22 6 35 6c12 0 21 8 21 19l5 9-5 2v7c0 4-3 6-7 6h-5v11M30 24c3-4 11-3 11 4s-8 8-10 4 2-7 5-5', shade: 'M24 60V50c-8-4-12-11-12-20 0-8 3-14 8-18-2 6-2 14 2 20 3 6 8 9 8 18v10z' },
  },
  {
    slug: 'industries', no: 'V', name: 'Inside Industries', short: 'Inside Industries', topic: 'Business & markets',
    line: 'How businesses and markets really work',
    intro: 'Research into industries and markets: who makes the money, why, and what the numbers say about where things are heading.',
    icon: { line: 'M6 58V32l13 8v-8l13 8v-8l13 8V14h10v44zM45 14V8h10v6M12 48h6M24 48h6M36 48h6M4 58h56', shade: 'M45 14h10v44H45z' },
  },
  {
    slug: 'sports', no: 'VI', name: 'Beyond the Scoreline', short: 'Beyond the Scoreline', topic: 'Sports',
    line: 'The games we love, measured',
    intro: 'Crowds, pressure, tactics and luck. The questions every fan argues about, tested against the evidence.',
    icon: { line: 'M20 8h24v12a12 12 0 0 1-24 0zM20 12h-8c0 8 4 12 10 12M44 12h8c0 8-4 12-10 12M32 32v12M26 44h12v12H26zM20 56h24', shade: 'M38 8h6v12a12 12 0 0 1-8 11.5z' },
  },
];

export const fieldGuide: Gallery = {
  slug: 'field-guide', no: '0', name: 'Field Guide', short: 'Field Guide', topic: 'How to research',
  line: 'How to dig for yourself',
  intro: 'Guides to reading research, weighing evidence and spotting nonsense.',
  icon: { line: 'M14 10h20l16 16v28H14zM34 10v16h16M20 34h24M20 42h24M20 50h16', shade: 'M34 10v16h16z' },
};

export function galleryFor(slug: string): Gallery {
  return galleries.find((g) => g.slug === slug) ?? fieldGuide;
}

const preview = import.meta.env.PUBLIC_PREVIEW === '1';

export function href(path: string): string {
  if (!preview) return path;
  const [base, hash] = path.split('#');
  if (base === '') return path;
  const clean = base.replace(/\/$/, '');
  const out = clean === '' ? '/index.html' : `${clean}.html`;
  return hash ? `${out}#${hash}` : out;
}
