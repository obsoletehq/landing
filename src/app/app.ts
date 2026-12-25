import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import {
  CROSSFADE_MS,
  ENDCARD_CTA_IN_MS,
  ENDCARD_LOCKUP_IN_MS,
  ENDCARD_RISE_END_MS,
  ENDCARD_RISE_START_MS,
  ENDCARD_START_MS,
  ENDCARD_SUBTITLE_IN_MS,
  ENDCARD_SUBTITLE_OUT_MS,
  FILM_PLATES,
  FilmPlate,
  GITHUB_URL,
  TOTAL_DURATION_MS,
} from './film-sequence';

/** Cubic ease matching cubic-bezier(0.22, 1, 0.36, 1) for scroll choreography. */
function easeOutCinema(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3.6);
}

/** Smooth Hermite S-curve for silky optical cross-dissolves. */
function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function progressBetween(now: number, start: number, end: number): number {
  if (end <= start) return now >= end ? 1 : 0;
  return Math.max(0, Math.min(1, (now - start) / (end - start)));
}

export interface RenderedPlateState {
  id: string;
  opacity: number;
  visible: boolean;
  transform: string;
  filter: string;
  zIndex: number;
}

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  host: {
    class: 'block w-full bg-[#06090e] select-none',
    '(window:scroll)': 'onWindowScroll()',
    '(window:resize)': 'onWindowResize()',
    '(window:keydown)': 'onWindowKeydown($event)',
  },
})
export class App implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly githubUrl = GITHUB_URL;
  protected readonly logoMarkUrl = '/images/obsoletehq-mark.png?v=2';
  protected readonly plates = FILM_PLATES;

  protected readonly prefersReducedMotion = signal(false);
  /** Smoothly damped scroll progress (0 → 1) mapped across TOTAL_DURATION_MS. */
  protected readonly scrollProgress = signal(0);
  protected readonly failedImages = signal<readonly string[]>([]);
  protected readonly loadedThrough = signal(2);

  private targetProgress = 0;
  private rafId: number | null = null;
  private lastTickMs = 0;
  private maxScrollPx = 1;
  private destroyed = false;
  private warmIndex = 0;
  private warmTimerId: number | null = null;

  protected readonly elapsedMs = computed(() => this.scrollProgress() * TOTAL_DURATION_MS);

  /** Dominant plate for background sky polarity & locked slogan text. */
  protected readonly activePlate = computed<FilmPlate | null>(() => {
    const ms = this.elapsedMs();
    if (ms >= ENDCARD_START_MS) {
      return null;
    }
    for (const plate of FILM_PLATES) {
      if (ms >= plate.startMs && ms < plate.endMs) {
        return plate;
      }
    }
    return FILM_PLATES[0];
  });

  protected readonly activeIndex = computed(() => {
    const ms = this.elapsedMs();
    if (ms >= ENDCARD_START_MS) {
      return FILM_PLATES.length - 1;
    }
    const index = FILM_PLATES.findIndex((plate) => ms >= plate.startMs && ms < plate.endMs);
    return index === -1 ? 0 : index;
  });

  /** Mount plates two cuts ahead of the playhead so the film loads as it plays. */
  private readonly preloadAhead = effect(() => {
    const target = Math.min(FILM_PLATES.length - 1, this.activeIndex() + 2);
    this.loadedThrough.update((current) => Math.max(current, target));
  });

  protected readonly isEndCard = computed(() => this.elapsedMs() >= ENDCARD_START_MS - CROSSFADE_MS);

  protected readonly skyColor = computed(() => this.activePlate()?.skyColor ?? '#06090e');

  protected readonly sloganText = computed(() => this.activePlate()?.text ?? '');

  protected readonly sloganInk = computed(() => this.activePlate()?.inkColor ?? '#ffffff');

  /** Gentle word-change optical settle when slogan text shifts ("Nothing" → "we build" → "stays"). */
  protected readonly sloganOpticalStyle = computed(() => {
    const plate = this.activePlate();
    if (!plate || !plate.text || this.prefersReducedMotion()) {
      return {opacity: plate?.text ? 1 : 0, filter: 'none', transform: 'translate(-50%, -100%)'};
    }
    const ms = this.elapsedMs();
    // Only soften on the FIRST frame of each new word phrase so repeated cuts hold razor-locked!
    const phraseStart =
      plate.text === 'Nothing' ? 8550 : plate.text === 'we build' ? 10350 : 11250;
    const phraseEnd =
      plate.text === 'Nothing' ? 10350 : plate.text === 'we build' ? 11250 : ENDCARD_START_MS;
    const enter = smoothstep(progressBetween(ms, phraseStart, phraseStart + 260));
    const exit = 1 - smoothstep(progressBetween(ms, phraseEnd - 220, phraseEnd));
    const amount = Math.min(enter, exit);
    const blur = (1 - amount) * 7;
    const yLift = (1 - enter) * 8;
    return {
      opacity: amount,
      filter: blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none',
      transform: `translate(-50%, calc(-100% + ${yLift.toFixed(1)}px))`,
    };
  });

  /**
   * Computes silky GPU-accelerated optical match-cut states for all 16 plates:
   * crossfade overlap + parallax depth zoom + subtle rack-focus blur + soft luminance pop.
   */
  protected readonly plateStates = computed<readonly RenderedPlateState[]>(() => {
    const ms = this.elapsedMs();
    const reduced = this.prefersReducedMotion();

    return FILM_PLATES.map((plate, idx) => {
      const fadeInStart = idx === 0 ? 0 : plate.startMs - CROSSFADE_MS;
      const fadeInEnd = idx === 0 ? 0 : plate.startMs + CROSSFADE_MS * 0.65;
      const fadeOutStart = plate.endMs - CROSSFADE_MS * 0.65;
      const fadeOutEnd = plate.endMs + CROSSFADE_MS;

      if (ms < fadeInStart || ms > fadeOutEnd) {
        return {
          id: plate.id,
          opacity: 0,
          visible: false,
          transform: `translateY(${plate.offsetY}) scale(${plate.scale})`,
          filter: 'none',
          zIndex: idx,
        };
      }

      const span = Math.max(1, plate.endMs - plate.startMs);
      const local = progressBetween(ms, plate.startMs, plate.endMs);

      const enterT = idx === 0 ? 1 : smoothstep(progressBetween(ms, fadeInStart, fadeInEnd));
      const exitT = 1 - smoothstep(progressBetween(ms, fadeOutStart, fadeOutEnd));
      const opacity = reduced
        ? ms >= plate.startMs && ms < plate.endMs
          ? 1
          : 0
        : Math.min(enterT, exitT);

      // Gentle continuous 70mm drift + incoming pull-in zoom
      const baseScale = plate.scale;
      const enterZoom = reduced ? 0 : (1 - enterT) * 0.055;
      const driftZoom = reduced ? 0 : local * 0.028;
      const exitZoom = reduced ? 0 : (1 - exitT) * -0.022;
      const finalScale = baseScale + enterZoom + driftZoom + exitZoom;

      // Optical rack-focus blur during transitions only (razor sharp during hold!)
      const edgeBlur = reduced ? 0 : (1 - Math.min(enterT, exitT)) * 6.5;
      const totalBlur = (plate.extraBlurPx ?? 0) + edgeBlur;
      const brightnessBoost = reduced ? 1 : 1 + (1 - enterT) * 0.1;

      const filterParts: string[] = [];
      if (totalBlur > 0.15) {
        filterParts.push(`blur(${totalBlur.toFixed(1)}px)`);
      }
      if (plate.extraFilter) {
        filterParts.push(plate.extraFilter);
      } else if (brightnessBoost > 1.01 && span > 0) {
        filterParts.push(`brightness(${brightnessBoost.toFixed(3)})`);
      }

      return {
        id: plate.id,
        opacity,
        visible: opacity > 0.004,
        transform: `translateY(${plate.offsetY}) scale(${finalScale.toFixed(4)})`,
        filter: filterParts.length > 0 ? filterParts.join(' ') : 'none',
        zIndex: idx + 1,
      };
    });
  });

  /** Subtle opening scroll cue resting calmly above the luminous ISS horizon. */
  protected readonly scrollCueOpacity = computed(() => {
    const p = this.scrollProgress();
    if (p >= 0.036) return 0;
    return 1 - easeOutCinema(progressBetween(p, 0.004, 0.036));
  });

  /** End card smooth orbital twilight crossfade & atmospheric bloom. */
  protected readonly endCardEarthOpacity = computed(() => {
    const ms = this.elapsedMs();
    if (ms < ENDCARD_START_MS - CROSSFADE_MS) return 0;
    return smoothstep(progressBetween(ms, ENDCARD_START_MS - CROSSFADE_MS, ENDCARD_START_MS + 650));
  });

  protected readonly endCardWarmth = computed(() => {
    const ms = this.elapsedMs();
    if (ms < ENDCARD_START_MS) return 0;
    return easeOutCinema(progressBetween(ms, ENDCARD_RISE_START_MS - 500, ENDCARD_RISE_END_MS + 450));
  });

  /** Optical blur-to-sharp subtitle beat ("Every tool fades. Only the thinking stays."). */
  protected readonly subtitleState = computed(() => {
    const ms = this.elapsedMs();
    if (ms < ENDCARD_SUBTITLE_IN_MS) {
      return {opacity: 0, blur: 10, yShift: 12};
    }
    if (ms < ENDCARD_SUBTITLE_OUT_MS) {
      const p = easeOutCinema(progressBetween(ms, ENDCARD_SUBTITLE_IN_MS, ENDCARD_SUBTITLE_IN_MS + 650));
      return {opacity: p, blur: (1 - p) * 10, yShift: (1 - p) * 14};
    }
    const out = easeOutCinema(progressBetween(ms, ENDCARD_SUBTITLE_OUT_MS, ENDCARD_LOCKUP_IN_MS + 320));
    return {opacity: 1 - out, blur: out * 8, yShift: -out * 14};
  });

  /** Optical blur-to-sharp brand lockup ([ø.] obsolete.) rising cleanly toward upper-third. */
  protected readonly lockupState = computed(() => {
    const ms = this.elapsedMs();
    const enter = easeOutCinema(progressBetween(ms, ENDCARD_LOCKUP_IN_MS, ENDCARD_LOCKUP_IN_MS + 680));
    const lift = easeOutCinema(progressBetween(ms, ENDCARD_RISE_START_MS, ENDCARD_RISE_END_MS));
    const yShift = -lift * 16.5;
    const blur = this.prefersReducedMotion() ? 0 : (1 - enter) * 9;
    return {
      opacity: enter,
      blur,
      transform: `translate(-50%, calc(-100% + ${yShift.toFixed(2)}svh + ${((1 - enter) * 10).toFixed(1)}px))`,
    };
  });

  /** Clean borderless clickable github text reveal beneath the risen lockup. */
  protected readonly ctaState = computed(() => {
    const ms = this.elapsedMs();
    if (ms < ENDCARD_CTA_IN_MS) return {opacity: 0, blur: 6, offset: 12};
    const p = easeOutCinema(progressBetween(ms, ENDCARD_CTA_IN_MS, ENDCARD_CTA_IN_MS + 750));
    return {
      opacity: p,
      blur: this.prefersReducedMotion() ? 0 : (1 - p) * 6,
      offset: (1 - p) * 12,
    };
  });

  protected readonly ctaInteractive = computed(() => this.ctaState().opacity > 0.35);

  /** Subtle opening glow breathing slowly on the ISS twilight horizon at scroll=0. */
  protected readonly openingBloomOpacity = computed(() => {
    const p = this.scrollProgress();
    if (p > 0.08) return 0;
    return 1 - smoothstep(progressBetween(p, 0.02, 0.08));
  });

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion.set(reducedQuery.matches);

    this.measureMaxScroll();
    this.syncTargetFromWindow(true);
    this.scheduleWarmUp();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stopDampingLoop();
    if (this.warmTimerId !== null) {
      window.clearTimeout(this.warmTimerId);
      this.warmTimerId = null;
    }
  }

  protected markImageFailed(src: string): void {
    this.failedImages.update((prev) => (prev.includes(src) ? prev : [...prev, src]));
  }

  protected isImageFailed(src: string | undefined): boolean {
    return src ? this.failedImages().includes(src) : false;
  }

  protected avifSrc(src: string): string {
    return src.replace(/\.webp$/, '.avif');
  }

  protected onWindowScroll(): void {
    if (!this.isBrowser) return;
    this.measureMaxScroll();
    this.syncTargetFromWindow(this.prefersReducedMotion());
  }

  protected onWindowResize(): void {
    if (!this.isBrowser) return;
    this.measureMaxScroll();
    this.syncTargetFromWindow(true);
    this.scheduleWarmUp();
  }

  protected onWindowKeydown(event: KeyboardEvent): void {
    if (!this.isBrowser) return;
    const stepMs = 950;
    const stepRatio = stepMs / TOTAL_DURATION_MS;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      this.scrollToRatio(Math.min(1, this.targetProgress + stepRatio), false);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.scrollToRatio(Math.max(0, this.targetProgress - stepRatio), false);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.scrollToRatio(0, false);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.scrollToRatio(1, false);
    }
  }

  private scrollToRatio(ratio: number, instant: boolean): void {
    this.measureMaxScroll();
    const clamped = Math.max(0, Math.min(1, ratio));
    window.scrollTo({
      top: clamped * this.maxScrollPx,
      behavior: instant || this.prefersReducedMotion() ? 'instant' : 'smooth',
    });
    if (instant) {
      this.targetProgress = clamped;
      this.scrollProgress.set(clamped);
    }
  }

  private measureMaxScroll(): void {
    const docHeight = document.documentElement.scrollHeight;
    const viewHeight = window.innerHeight;
    this.maxScrollPx = Math.max(1, docHeight - viewHeight);
  }

  private syncTargetFromWindow(snap: boolean): void {
    const ratio = Math.max(0, Math.min(1, window.scrollY / this.maxScrollPx));
    this.targetProgress = ratio;

    if (snap) {
      this.stopDampingLoop();
      this.scrollProgress.set(ratio);
      return;
    }

    this.ensureDampingLoop();
  }

  private ensureDampingLoop(): void {
    if (!this.isBrowser || this.destroyed || this.rafId !== null) return;
    this.lastTickMs = performance.now();

    const step = (now: number) => {
      if (this.destroyed) {
        this.rafId = null;
        return;
      }

      const dt = Math.min(64, Math.max(1, now - this.lastTickMs));
      this.lastTickMs = now;

      const current = this.scrollProgress();
      const delta = this.targetProgress - current;

      if (Math.abs(delta) < 0.00012) {
        this.scrollProgress.set(this.targetProgress);
        this.rafId = null;
        return;
      }

      // Silky cinema damping independent of display refresh rate (60Hz/120Hz/144Hz).
      const alpha = 1 - Math.exp(-dt * 0.01);
      this.scrollProgress.set(current + delta * alpha);
      this.rafId = window.requestAnimationFrame(step);
    };

    this.rafId = window.requestAnimationFrame(step);
  }

  private stopDampingLoop(): void {
    if (this.isBrowser && this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  /** Pulls the rest of the film into the cache one plate at a time after first paint. */
  private scheduleWarmUp(): void {
    if (this.destroyed || this.warmTimerId !== null) return;
    this.warmTimerId = window.setTimeout(() => {
      this.warmTimerId = null;
      this.warmNextPlate();
    }, 250);
  }

  private warmNextPlate(): void {
    if (this.destroyed) return;
    const plate = FILM_PLATES[this.warmIndex++];
    if (!plate) return;
    if (this.warmIndex <= this.loadedThrough() + 1) {
      this.scheduleWarmUp();
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.fetchPriority = 'low';
    img.onload = () => this.scheduleWarmUp();
    img.onerror = () => {
      img.onerror = () => this.scheduleWarmUp();
      img.src = plate.src;
    };
    img.src = this.avifSrc(plate.src);
  }
}
