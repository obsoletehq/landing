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
  /** Tiny inline thumbnail shown blurred until the full plate loads. */
  blurDataUrl: string;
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

export const FILM_PLATES: readonly FilmPlate[] = [
  {
    id: 'earth-twilight',
    startMs: 0,
    endMs: 1050,
    phase: 'overture',
    skyColor: '#06090e',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    src: '/plates/earth-twilight.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACwAwCdASoYAA4APsFSpEunpKOhsAgA8BgJQBhQBDvwI1IDanXg8AD++E1swQcRmvWNkzsj5yojmM13YNCjJtFzLGAescfxDVZC4TiqYDklWhJFbb74HlhWYB807ac00Uwt4I/o728EAA==',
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
    src: '/plates/amber-glass.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAACQBACdASoYAA4APsFQoUsnpKMhsAgA8BgJbACsLwAVZ432qsOWYn9uJpQr5gAA/vhNQDArCnUsIcuo2IJXGgLCXbY6xrPkxo2JmNn9JvVEviWgclfjgSMuFl7Xfkcty/VnRDItLeCER1b0hhEu18RAR+STF3uQIsB7DmNXuHAaaWND8Tw8DgAA',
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
    src: '/plates/golden-droplet.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAwCdASoYAA4APsFcpEwnpaOiMAgA8BgJQBdgDSviSSFJ+8IlaZAA/v630NS+mvDKDdqv+VQy6BQyDFg2GW+D/HsqkX6tHs4YZnubwFutLnAK/3J1lr1ViFNl01hlO07ZAyJFJdG3RRwA',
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
    src: '/plates/terracotta-earth.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAACwAwCdASoYAA4APsFQoUsnpKMhsAgA8BgJZgCw7CHfl4gsy0peQAD+6mgDdDZ1TYQhX9Bcuty0zrWw1r51Ac9d4uJGe6705zMkGGcSXO/dRDcUCTuaMd593z60gno0p4GrRrovXrKQa/ykNQAAAA==',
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
    src: '/plates/blueprint-cyanotype.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASoYAA0APsFOoEqnpCMhsAgA8BgJQBWF0AAQK30j+2oAAP7t4ihRBbphrQuh/bq+ZgT8ikWMreu8Wk5pieCoUSztRFMSzUfivNLEXigA',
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
    src: '/plates/fresh-leaf.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQBACdASoYAA4APsFOoUqnpCMhsAgA8BgJbACdMoADTrGw0cJwsR1oTFmgAP7zc+3ZQC5BcugiYDTte9osmflfn4HKP2YE1ycMwpRXLPo4pzVhcA9Hg4BcKTcNfRXiy1KTLOYVf90AYAERYbCjU0W+hLmXN5a/nsMfH2XxuZ0a5LQAAAA=',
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
    src: '/plates/magenta-micro.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADQAwCdASoYAA4APsFOoUqnpCMhsAgA8BgJaAAAW+uIC0u4ruG+fcgA/vhIblevrmVB/JPCEGPZyppiAv2dTrbQovf/qo+XerO+eMEtzo3iX6eoquII7XbikKXL83SP/I02m2ab39xKFkfpNEffb+AA',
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
    src: '/plates/ancient-pottery.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACwBACdASoYAA4APsFSoUqnpKMhsAgA8BgJQBOkCYwUIv9m8gFWNdkR2hsgLEaAAP7yrPVfZBKv5jq5d1ijak0mexQX6v/OpTTbKzxyBNEZNsKmTILbdj+fMtPUq5p5L1mH1hJ926sY8q67E/gayFuK5W3NKxM62NouQE74YZwd+v95sAA=',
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
    src: '/plates/parchment-arch.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQBACdASoYAA4APsFOoUqnpCMhsAgA8BgJQBOmUABp0yyl/YmUUR55pGIAAP7rPAV2YIspJO0iJTY9UlCQu406dMxymslnjkvGHqyywMi9goXeHVOfOPIxt5KEpyABuRtYOVDBY4HgYYAA',
    offsetY: '2%',
    scale: 1.05,
    featherTop: true,
    alt: 'Antique cream vellum manuscript arch painted in sage green and gold leaf',
  },

  // Phase 2: locked-text match-cut slogan "Nothing we build stays."
  {
    id: 'oxidized-mineral',
    startMs: 8550,
    endMs: 9450,
    phase: 'slogan',
    skyColor: '#010e10',
    inkColor: '#ffffff',
    uiTheme: 'dark',
    text: 'Nothing',
    src: '/plates/oxidized-mineral.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAAAwBACdASoYAA4APsFQoEqnpKMhsAgA8BgJQBOmUASzYv9XYcXCxvUcvBQA/vd7Qaqxil4SUWideYLWuz8Dq6s41lVGPbgDc7lcHcfbBZN6VJM7XCJrsjFblu6OxQhYOznbIwkFpoUArT8Gu+Z6DhczkX7UndHxN5x18AAA',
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
    src: '/plates/earth-twilight.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACwAwCdASoYAA4APsFSpEunpKOhsAgA8BgJQBhQBDvwI1IDanXg8AD++E1swQcRmvWNkzsj5yojmM13YNCjJtFzLGAescfxDVZC4TiqYDklWhJFbb74HlhWYB807ac00Uwt4I/o728EAA==',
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
    src: '/plates/woven-tapestry.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoYAA4APsFQoUqnpKMhsAgA8BgJbACdMoRwJoAFe4ByngRAAP7f77fn1DsEoUBzo96d0gNiNZErTLOt2OriHTRjvJa6Fh/aTNitfF0feRJoFAb0325qPyJXtsp/iskR9D7ScaWVJe9c8gZNHgoK59lbIv8hEr7IZkO0Uhrn+9AAAA==',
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
    src: '/plates/plum-agate.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACQBACdASoYAA4APsFOoUqnpCMhsAgA8BgJQBOmUAS1gv9cD3/bqvP6M3W8gMAA/uveqS98hYHlLxudJlDx+YQcKKIPJCuRGf/YkZ+88GjEvi2eBCUwn3ejWSKdHrg6n+EUxvXWWUrwOymf5q1WxpIcIznYDt6WGcXt6blNBAHWKH+QAAA=',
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
    src: '/plates/monochrome-fossil.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwBACdASoYAA4APsFOoUqnpCMhsAgA8BgJaQAE+z2LSDfznPXuKdykNOs9AAD++ElPElAhONgjXTfXAo12kp72o1hDU76Sh9fhY2E9KGIJL8Be3It0Rs4gQt4i2+M+2JnBqEx2mLr2I+me7ZEFRPz+nCX+bZpJqY6kU/L9TxJN0aIxv8sDTeJeAAA=',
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
    src: '/plates/vascular-stem.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBACdASoYAA4APsFSpEunpKOhsAgA8BgJQBadBDv2Pfmcqr/YMJ8ygAD+9MuP6Tl5XPpD8x/7kGM7IMWkLE3ufJfOk3ev7Hjaf/zLikqo7cO9K6cZOR7c6oLL1I+/iQL+pkmBRi2SzDsO5KrOCDJCIQVTiA/pZduPsCF17hllyRjiGPR7vkQEMTSakCAA',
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
    src: '/plates/sepia-sketch.webp',
    blurDataUrl: 'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAABwAwCdASoYAA0APsFOoksnpCMhsAgA8BgJQBYdhDvYadkRgwAA/ugIII80+ayy7vFY+VywSL/gPxI5OWYds5AEjpfVR2N3om7DWkrfKv+MFYScS7YxRiVi2qOXP/HQPwq319ReWhVKWUaQbHbrEkgA',
    offsetY: '3%',
    scale: 1.06,
    featherTop: true,
    alt: 'Raw black-ink archival sketch arc on speckled sepia parchment',
  },
];
