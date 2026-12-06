import { scrollToId } from './motion';

// Los proyectos bloqueados (en desarrollo) no abren caso de estudio: quien
// intente abrirlos llega a su lámina del carrusel, que muestra el candado.
export const SHOW_PROJECT_EVENT = 'vch:show-project';

export function showProjectInCarousel(slug) {
  window.dispatchEvent(new CustomEvent(SHOW_PROJECT_EVENT, { detail: slug }));
  scrollToId('proyectos', { focus: false });
}
