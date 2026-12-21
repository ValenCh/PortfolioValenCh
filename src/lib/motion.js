// Motor de movimiento del sitio: GSAP + ScrollTrigger + Lenis.
// Todo se inicializa en el cliente (efectos), nunca durante el prerender.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'power3.out', duration: 0.8 });

export { gsap, ScrollTrigger, useGSAP };

let lenis = null;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Desplazamiento suave con Lenis, sincronizado con el ticker de GSAP. */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Pausa el scroll de fondo (diálogos abiertos). */
export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/**
 * Posición de scroll que deja el *contenido* de la sección (no su borde) justo
 * debajo del header fijo. Las secciones tienen mucho padding superior: alinear
 * el borde dejaba ese espacio vacío arriba y cortaba el final de la sección.
 */
function sectionTarget(el) {
  const island = document.querySelector('header > div');
  const headerBottom = island ? island.getBoundingClientRect().bottom : 84;
  const paddingTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
  const gap = 28;
  const top = el.getBoundingClientRect().top + window.scrollY + paddingTop - headerBottom - gap;
  return Math.max(0, Math.round(top));
}

/** Lleva a una sección (#id) respetando el header fijo y el movimiento reducido. */
export function scrollToId(id, { focus = true } = {}) {
  const el = id === 'top' ? document.body : document.getElementById(id);
  if (!el) return;
  const done = () => {
    if (!focus || id === 'top') return;
    const heading = el.querySelector('h2, h1') ?? el;
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  };
  const top = id === 'top' ? 0 : sectionTarget(el);
  if (lenis) {
    // Con un número Lenis no suma `scroll-padding-top`: el destino es exacto.
    // `force`: funciona aunque Lenis siga pausado por un diálogo que se está cerrando.
    lenis.scrollTo(top, { duration: 1.1, force: true, onComplete: done });
  } else {
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    done();
  }
  if (history.replaceState) history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
}

/** Desplaza la página `delta` px (con Lenis si está activo y respetando el movimiento reducido). */
export function scrollByOffset(delta) {
  if (!delta) return;
  const top = Math.max(0, Math.round(window.scrollY + delta));
  if (lenis) lenis.scrollTo(top, { duration: 0.8, force: true });
  else window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/**
 * Revelado de bloques al entrar en pantalla. Solo anima lo que está debajo
 * del pliegue al cargar: lo visible en el HTML prerenderizado no se oculta.
 */
export function revealOnScroll(scope) {
  if (prefersReducedMotion()) return;
  const items = gsap.utils.toArray('[data-reveal]', scope);
  const fold = window.innerHeight * 0.92;
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < fold) return;
    const delay = Number(el.dataset.revealDelay || 0);
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power4.out',
        delay,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    );
  });
}
