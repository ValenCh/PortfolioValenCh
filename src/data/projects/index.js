// Descubre todos los proyectos de esta carpeta: agregar un archivo
// <slug>.js alcanza para que aparezca en el carrusel, en el buscador,
// en el árbol de habilidades y en la trayectoria.
const modules = import.meta.glob(['./*.js', '!./index.js'], { eager: true });

export const projects = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) ?? null;
}

/** Proyectos cuyo stack incluye la tecnología (mismo nombre que en skills). */
export function projectsUsing(skillName) {
  return projects.filter((p) => p.stack.includes(skillName));
}
