// Smooth scrolling for the whole site (GSAP ScrollSmoother).
// Desktop with a mouse or trackpad only: touch already scrolls smoothly, and reduced motion
// gets native scrolling. Imported by any script that creates ScrollTriggers, so the smoother
// always exists first and pins use the right mode.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const SMOOTH = 1.1; // seconds the content takes to catch up with the scroll position
const NAV_OFFSET = 64; // keeps anchored sections clear of the fixed nav

const wrapper = document.getElementById('smooth-wrapper');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

export const smoother: ScrollSmoother | null =
  wrapper && fine
    ? ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: reduce.matches ? 0 : SMOOTH,
        smoothTouch: false,
        effects: false,
      })
    : null;

if (smoother) {
  document.documentElement.classList.add('is-smooth');
  reduce.addEventListener('change', () => smoother.smooth(reduce.matches ? 0 : SMOOTH));

  // The wrapper is overflow: clip (global.css), so the browser can't scroll it for fragment
  // jumps or focus. Keyboard users still need focused elements brought into view: do it here.
  // The pinned Work section handles its own panels.
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (!el?.getBoundingClientRect || el.closest('.work.is-pinned') || el === document.body) return;
    const r = el.getBoundingClientRect();
    if (r.top < NAV_OFFSET || r.bottom > innerHeight) smoother.scrollTo(el, !reduce.matches, 'center center');
  });

  const targetFor = (hash: string): Element | 0 | null => {
    if (hash === '#top' || hash === '#') return 0;
    try { return document.querySelector(decodeURIComponent(hash)); } catch { return null; }
  };

  // Same-page links (nav, skip link, "See my work"): the content lives in a transformed
  // wrapper, so the browser's own anchor jump can't find it. Route them through the smoother.
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const target = targetFor(url.hash);
    if (target === null) return;
    e.preventDefault();
    smoother.scrollTo(target, !reduce.matches, `top ${NAV_OFFSET}px`);
    history.pushState(null, '', url.hash);
    if (target instanceof HTMLElement) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });

  // Hash changed on the open page (typed into the address bar, back/forward): glide there.
  addEventListener('hashchange', () => {
    const target = targetFor(location.hash);
    // After the browser's own (no-op) jump attempt.
    if (target !== null) requestAnimationFrame(() => requestAnimationFrame(() => smoother.scrollTo(target, !reduce.matches, `top ${NAV_OFFSET}px`)));
  });

  // Arriving with a hash (e.g. /#work from the résumé page). The browser's own anchor jump
  // runs at load and can't account for the transformed content, so correct it after load.
  if (location.hash) {
    const target = targetFor(location.hash);
    if (target !== null) {
      // Jump straight there (no glide from the top): smoothing off for this one move.
      const land = () => setTimeout(() => {
        smoother.smooth(0);
        smoother.scrollTo(target, false, `top ${NAV_OFFSET}px`);
        requestAnimationFrame(() => requestAnimationFrame(() => smoother.smooth(reduce.matches ? 0 : SMOOTH)));
      }, 60);
      if (document.readyState === 'complete') land(); else addEventListener('load', land, { once: true });
    }
  }
}
