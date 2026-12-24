export type PlateId =
  | 'earth-twilight'
  | 'amber-glass'
  | 'golden-droplet'
  | 'terracotta-earth'
  | 'blueprint-cyanotype'
  | 'fresh-leaf'
  | 'magenta-micro'
  | 'ancient-pottery'
  | 'parchment-arch'
  | 'oxidized-mineral'
  | 'planetary-glow'
  | 'woven-tapestry'
  | 'plum-agate'
  | 'monochrome-fossil'
  | 'vascular-stem'
  | 'sepia-sketch';

export type FilmPhase = 'overture' | 'slogan' | 'endcard';

export interface FilmPlate {
  id: PlateId;
  startMs: number;
  endMs: number;
  phase: FilmPhase;
  skyColor: string;
  inkColor: '#ffffff' | '#141413';
  uiTheme: 'dark' | 'light';
  text?: string;
  src: string;
  /** Vertical offset in % of viewport height so each raster rim locks to the 60% apex. */
  offsetY: string;
  /** Base scale multiplier for seamless full-bleed framing. */
  scale: number;
  /** Fade top edge of shifted raster plate smoothly into skyColor. */
  featherTop: boolean;
  /** Soft optical defocus filter for the dreamlike planetary glow cut. */
  extraBlurPx?: number;
  /** Optional saturation/brightness boost for atmospheric glow cut. */
  extraFilter?: string;
  alt: string;
}

export const TOTAL_DURATION_MS = 20000;

/** Cross-fade overlap duration around every plate boundary (ms) for silky optical match-cuts. */
export const CROSSFADE_MS = 240;

/** Phase 3 End Card sub-beat timestamps (ms). */
export const ENDCARD_START_MS = 14850;
export const ENDCARD_SUBTITLE_IN_MS = 15050;
export const ENDCARD_SUBTITLE_OUT_MS = 16650;
export const ENDCARD_LOCKUP_IN_MS = 16750;
export const ENDCARD_RISE_START_MS = 17950;
export const ENDCARD_RISE_END_MS = 19450;
export const ENDCARD_CTA_IN_MS = 18550;

export const GITHUB_URL = 'https://github.com/obsoletehq';

export const RASTER_PRELOAD_URLS: readonly string[] = [
  '/plates/earth-twilight.jpg',
  '/plates/amber-glass.jpg',
  '/plates/golden-droplet.jpg',
  '/plates/terracotta-earth.jpg',
  '/plates/blueprint-cyanotype.jpg',
  '/plates/fresh-leaf.jpg',
  '/plates/magenta-micro.jpg',
  '/plates/ancient-pottery.jpg',
  '/plates/parchment-arch.jpg',
  '/plates/oxidized-mineral.jpg',
  '/plates/woven-tapestry.jpg',
  '/plates/plum-agate.jpg',
  '/plates/monochrome-fossil.jpg',
  '/plates/vascular-stem.jpg',
  '/plates/sepia-sketch.jpg',
  '/images/obsoletehq-mark.png?v=2',
];

export const FILM_PLATES: readonly FilmPlate[] = [
  // ── Phase 1 — Silent Rapid Match-Cut Overture ────────────────────────────
  {
    id: 'earth-twilight',
    startMs: 0,
    endMs: 1050,
    phase: 'overture',
    skyColor: '#06090e',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/earth-twilight.jpg',
    offsetY: '0%',
    scale: 1.03,
    featherTop: false,
    alt: 'Orbital view of Earth twilight horizon glowing cerulean and amber with distant city lights',
  },
  {
    id: 'amber-glass',
    startMs: 1050,
    endMs: 1980,
    phase: 'overture',
    skyColor: '#010101',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/amber-glass.jpg',
    offsetY: '14%',
    scale: 1.05,
    featherTop: true,
    alt: 'Macro translucent amber glass rim with refracted micro-bubbles',
  },
  {
    id: 'golden-droplet',
    startMs: 1980,
    endMs: 2910,
    phase: 'overture',
    skyColor: '#010101',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/golden-droplet.jpg',
    offsetY: '5%',
    scale: 1.04,
    featherTop: true,
    alt: 'Golden liquid meniscus curve with suspended droplet',
  },
  {
    id: 'terracotta-earth',
    startMs: 2910,
    endMs: 3840,
    phase: 'overture',
    skyColor: '#d2d3d2',
    inkColor: '#141413',
    uiTheme: 'light',
    src: '/plates/terracotta-earth.jpg',
    offsetY: '15%',
    scale: 1.06,
    featherTop: true,
    alt: 'Cracked terracotta earthenware curve against pale grey',
  },
  {
    id: 'blueprint-cyanotype',
    startMs: 3840,
    endMs: 4770,
    phase: 'overture',
    skyColor: '#164a76',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/blueprint-cyanotype.jpg',
    offsetY: '1%',
    scale: 1.04,
    featherTop: true,
    alt: 'Authentic vintage architectural cyanotype blueprint arc with white chalk ticks',
  },
  {
    id: 'fresh-leaf',
    startMs: 4770,
    endMs: 5700,
    phase: 'overture',
    skyColor: '#eee2c9',
    inkColor: '#141413',
    uiTheme: 'light',
    src: '/plates/fresh-leaf.jpg',
    offsetY: '15%',
    scale: 1.06,
    featherTop: true,
    alt: 'Backlit macro green botanical leaf edge against warm cream paper',
  },
  {
    id: 'magenta-micro',
    startMs: 5700,
    endMs: 6650,
    phase: 'overture',
    skyColor: '#010100',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/magenta-micro.jpg',
    offsetY: '-2%',
    scale: 1.05,
    featherTop: false,
    alt: 'Microscopic magenta biological rim with red-orange droplets',
  },
  {
    id: 'ancient-pottery',
    startMs: 6650,
    endMs: 7600,
    phase: 'overture',
    skyColor: '#1a1e20',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/ancient-pottery.jpg',
    offsetY: '23%',
    scale: 1.06,
    featherTop: true,
    alt: 'Ancient terracotta pottery rim with black meander pattern',
  },
  {
    id: 'parchment-arch',
    startMs: 7600,
    endMs: 8550,
    phase: 'overture',
    skyColor: '#e2d2b1',
    inkColor: '#141413',
    uiTheme: 'light',
    src: '/plates/parchment-arch.jpg',
    offsetY: '2%',
    scale: 1.05,
    featherTop: true,
    alt: 'Antique cream vellum manuscript arch painted in sage green and gold leaf',
  },

  // ── Phase 2 — Locked-Text Match-Cut Slogan: "Nothing we build stays." ────
  {
    id: 'oxidized-mineral',
    startMs: 8550,
    endMs: 9450,
    phase: 'slogan',
    skyColor: '#010e10',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'Nothing',
    src: '/plates/oxidized-mineral.jpg',
    offsetY: '15%',
    scale: 1.06,
    featherTop: true,
    alt: 'Oxidized teal and crimson mineral texture horizon',
  },
  {
    id: 'planetary-glow',
    startMs: 9450,
    endMs: 10350,
    phase: 'slogan',
    skyColor: '#010101',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'Nothing',
    src: '/plates/earth-twilight.jpg',
    offsetY: '0%',
    scale: 1.15,
    featherTop: false,
    extraBlurPx: 14,
    extraFilter: 'saturate(1.48) brightness(1.16)',
    alt: 'Soft-blurred glowing blue and orange planetary arc',
  },
  {
    id: 'woven-tapestry',
    startMs: 10350,
    endMs: 11250,
    phase: 'slogan',
    skyColor: '#51708b',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'we build',
    src: '/plates/woven-tapestry.jpg',
    offsetY: '10%',
    scale: 1.08,
    featherTop: true,
    alt: 'Woven denim-blue linen above burnt-orange botanical tapestry edge',
  },
  {
    id: 'plum-agate',
    startMs: 11250,
    endMs: 12150,
    phase: 'slogan',
    skyColor: '#472134',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'stays',
    src: '/plates/plum-agate.jpg',
    offsetY: '24%',
    scale: 1.06,
    featherTop: true,
    alt: 'Macro banded purple and white agate geode crystal rim',
  },
  {
    id: 'monochrome-fossil',
    startMs: 12150,
    endMs: 13050,
    phase: 'slogan',
    skyColor: '#000000',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'stays',
    src: '/plates/monochrome-fossil.jpg',
    offsetY: '19%',
    scale: 1.06,
    featherTop: true,
    alt: 'Monochrome ridged seashell fossil rim against pure black',
  },
  {
    id: 'vascular-stem',
    startMs: 13050,
    endMs: 13950,
    phase: 'slogan',
    skyColor: '#f0ede6',
    inkColor: '#141413',
    uiTheme: 'light',
    text: 'stays',
    src: '/plates/vascular-stem.jpg',
    offsetY: '-7%',
    scale: 1.08,
    featherTop: true,
    alt: 'Stained microscope plant-stem cross-section against off-white',
  },
  {
    id: 'sepia-sketch',
    startMs: 13950,
    endMs: ENDCARD_START_MS,
    phase: 'slogan',
    skyColor: '#e2cda6',
    inkColor: '#141413',
    uiTheme: 'light',
    text: 'stays',
    src: '/plates/sepia-sketch.jpg',
    offsetY: '3%',
    scale: 1.06,
    featherTop: true,
    alt: 'Raw black-ink archival sketch arc on speckled sepia parchment',
  },
];
