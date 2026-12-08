import { useEffect } from 'react';

// Separación que deja la navegación por anclas entre la barra fija y el
// contenido de la sección (= lib/motion.js → sectionTarget).
const ANCHOR_GAP = 28;

/**
 * Para secciones que deben entrar en una pantalla al llegar desde el menú:
 * escribe en `targetRef` dos variables CSS medidas en el navegador real
 * (cambian con el zoom, la ventana y el alto de la barra fija):
 *   --fit-h       alto disponible debajo de la cabecera de la sección
 *   --sticky-top  dónde puede pegarse un elemento sin quedar bajo la barra
 * `headSelector` es la cabecera de la sección (se busca dentro de <section>).
 */
export function useViewportFit(targetRef, headSelector, { bottomGap = 20 } = {}) {
  useEffect(() => {
    const target = targetRef.current;
    const head = target.closest('section')?.querySelector(headSelector);
    const fit = () => {
      const island = document.querySelector('header > div');
      const headerBottom = Math.max(island ? island.getBoundingClientRect().bottom : 0, 84);
      const headH = head ? head.offsetHeight + parseFloat(getComputedStyle(head).marginBottom || 0) : 0;
      target.style.setProperty('--fit-h', `${Math.round(window.innerHeight - headerBottom - ANCHOR_GAP - headH - bottomGap)}px`);
      target.style.setProperty('--sticky-top', `${Math.round(headerBottom + 24)}px`);
    };
    fit();
    window.addEventListener('resize', fit);
    const ro = new ResizeObserver(fit);
    if (head) ro.observe(head);
    return () => {
      window.removeEventListener('resize', fit);
      ro.disconnect();
    };
  }, [targetRef, headSelector, bottomGap]);
}
