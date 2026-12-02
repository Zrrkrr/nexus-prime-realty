// Single entry for all client modules. Heavy modules lazy + idle-gated.

import { initAnimations } from './animations';
import { initCardSliders } from './card-slider';
import { initLenis } from './lenis';
import { initLifestyleSlider } from './lifestyle-slider';
// @ts-expect-error plain JS module
import { initTowerExplorer } from './tower-explorer.js';
import { initNav } from './nav';
import { initNeighbourhood } from './neighbourhood';
import { initOverlays } from './overlays';
import { initVisionScroll } from './vision-scroll';

let revealObserver: IntersectionObserver | null = null;

function initReveal() {
  destroyReveal();
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
  );

  elements.forEach((el) => revealObserver!.observe(el));
}

function destroyReveal() {
  revealObserver?.disconnect();
  revealObserver = null;
}

type FooterShaderModule = typeof import('./footer-shaders');

let footerModule: FooterShaderModule | null = null;
let footerReadyPromise: Promise<void> | null = null;

function loadFooterShaders(): Promise<void> {
  if (footerReadyPromise) return footerReadyPromise;
  footerReadyPromise = (async () => {
    footerModule = await import('./footer-shaders');
    await footerModule.initFooterShaders();
    // Uncomment to enable Tweakpane shader debug panel in dev:
    // if (import.meta.env.DEV) {
    //   const { initFooterDebug } = await import('./footer-debug');
    //   initFooterDebug();
    // }
  })();
  return footerReadyPromise;
}

export function footerShadersReady(): Promise<void> {
  return footerReadyPromise ?? Promise.resolve();
}

function canRunShaders(): boolean {
  // ?noshaders query param to force-disable
  if (new URLSearchParams(window.location.search).has('noshaders')) return false;

  // Mobile devices — skip entirely
  if (window.matchMedia('(pointer: coarse)').matches) return false;

  return true;
}

function scheduleFooterShaders() {
  if (!canRunShaders()) return;
  // Load the (large) footer shader code only when the footer is about to come into view, so it never
  // competes with the 3D tower on the first screen.
  // (the footer itself is fixed behind the page, so it always counts as "visible": watch the last section instead)
  const footer = document.querySelector('#enquire') ?? document.querySelector('[data-footer]');
  if (!footer) return;
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        void loadFooterShaders();
      }
    },
    { rootMargin: '600px 0px' },
  );
  io.observe(footer);
}

function onPageLoad() {
  initLenis();
  initNav();
  initTowerExplorer();
  initAnimations();
  initLifestyleSlider();
  initNeighbourhood();
  initVisionScroll();
  initOverlays();
  initCardSliders();
  initReveal();
  scheduleFooterShaders();
}

export function bootstrap() {
  onPageLoad();
}
