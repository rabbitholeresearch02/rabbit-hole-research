// Cover images for each article. All are public-domain works from Wikimedia Commons.
// To add one: put the picture in public/images/ and add a line here, keyed by the article's file name.
// "focus" moves the crop when a picture is trimmed to fit (e.g. 'center top').

export type Cover = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  source: string;
  focus?: string;
};

export const covers: Record<string, Cover> = {
  '009-the-cobra-effect': {
    src: '/images/009-cobra.jpg',
    alt: 'A pen drawing of a cobra rearing up with its hood spread, facing a small mongoose across a clump of grass.',
    caption: "Nag the cobra faces the mongoose Rikki-tikki-tavi. Illustration by W. H. Drake for Rudyard Kipling's The Jungle Book, 1894.",
    credit: 'Internet Archive Book Images; no known copyright restrictions, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:The_jungle_book_(1894)_(14781830711).jpg',
    focus: 'center 45%',
  },
  '008-why-we-cant-we-stop-watching-true-crime': {
    src: '/images/008-true-crime.jpg',
    alt: 'An engraving of a vast crowd surging around a cart and a gallows, with spectators packed into a wooden stand.',
    caption: "The Idle 'Prentice Executed at Tyburn, William Hogarth, 1747. In the foreground, a woman sells copies of the condemned man's last dying speech.",
    credit: 'Public domain, via Wikimedia Commons',
    source: "https://commons.wikimedia.org/wiki/File:William_Hogarth_-_Industry_and_Idleness,_Plate_11;_The_Idle_%27Prentice_Executed_at_Tyburn.png",
    focus: 'center 60%',
  },
  '007-why-airlines-struggle-to-make-money': {
    src: '/images/007-airlines.jpg',
    alt: 'A large four-engined biplane airliner on open ground, with passengers and vehicles around it.',
    caption: 'An Imperial Airways Handley Page H.P.42, "Hanno", awaiting departure at Samakh, October 1931.',
    credit: 'Matson Photograph Collection, Library of Congress; public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Handley_Page_HP42.jpg',
    focus: 'center 45%',
  },
  '006-how-historians-know': {
    src: '/images/006-historians.jpg',
    alt: 'A medieval illumination of a scribe in a pink robe writing at a slanted desk, surrounded by books.',
    caption: 'The scribe and translator Jean Miélot at his desk, from a Flemish manuscript, second half of the 15th century.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:Jean_Mi%C3%A9lot,_Brussels.jpg',
    focus: 'center 40%',
  },
  '005-psychology-of-the-penalty-shootout': {
    src: '/images/005-penalty-shootout.jpg',
    alt: 'An engraving of footballers in striped shirts challenging for a header near the goal, with a crowd behind.',
    caption: 'A football match, engraving from Athletics and Football, 1894.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:Athletics_and_football_(1894)_(14777984175).jpg',
  },
  '004-do-sequels-earn-less': {
    src: '/images/004-sequels.jpg',
    alt: 'A black-and-white film still of a bullet-shaped capsule being loaded into a giant cannon above painted rooftops.',
    caption: 'A still from Georges Méliès, A Trip to the Moon, 1902.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:Le_Voyage_dans_la_Lune_(1902).webm',
  },
  '003-why-so-many-flood-stories': {
    src: '/images/003-flood-myths.jpg',
    alt: 'An engraving of people and a tigress clinging to a rock as flood waters rise around them.',
    caption: 'The Deluge, Gustave Doré, from his illustrated Bible, 1866.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_The_Holy_Bible_-_Plate_I,_The_Deluge.jpg',
    focus: 'center 35%',
  },
  '002-experiments-that-did-not-replicate': {
    src: '/images/002-replication.jpg',
    alt: 'A candlelit painting of a family watching a lecturer demonstrate an experiment with a bird in a glass vessel.',
    caption: 'An Experiment on a Bird in the Air Pump, Joseph Wright of Derby, 1768.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:An_Experiment_on_a_Bird_in_an_Air_Pump_by_Joseph_Wright_of_Derby,_1768.jpg',
    focus: 'center 35%',
  },
  '001-the-vanishing-home-advantage': {
    src: '/images/001-home-advantage.jpg',
    alt: 'A black-and-white photograph of a dense crowd spilling across a football pitch.',
    caption: 'The crowd at the first FA Cup Final at Wembley, 1923.',
    credit: 'Photographer unknown; public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:White_Horse_Final1923.jpg',
  },
  '000-how-to-read-a-research-paper': {
    src: '/images/000-research-paper.jpg',
    alt: 'A painting of an old man on a library ladder, reading one book with another under his arm.',
    caption: 'The Bookworm, Carl Spitzweg, about 1850.',
    credit: 'Public domain, via Wikimedia Commons',
    source: 'https://commons.wikimedia.org/wiki/File:Carl_Spitzweg_-_%22The_Bookworm%22.jpg',
    focus: 'center 30%',
  },
};

export function coverFor(slug: string): Cover | undefined {
  return covers[slug];
}
