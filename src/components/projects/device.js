// Qué dispositivo representa cada captura de un proyecto (no el dispositivo
// del visitante): una captura de una app Android va en un teléfono aunque el
// portfolio se mire desde una computadora.
//
// Prioridad: `device` de la captura › `device` de su grupo de galería ›
// proporción de la imagen › marco neutro.

export const DEVICES = ['phone', 'tablet', 'laptop', 'desktop', 'frame'];

// Nombres históricos del esquema de proyectos (gallery[].device).
const ALIASES = { browser: 'laptop', web: 'laptop', mobile: 'phone', monitor: 'desktop' };

export function normalizeDevice(name) {
  if (!name) return null;
  const device = ALIASES[name] ?? name;
  return DEVICES.includes(device) ? device : null;
}

/** Deduce el dispositivo solo a partir de la proporción (alto / ancho). */
export function inferDevice({ width, height } = {}) {
  if (!width || !height) return 'frame';
  const r = height / width;
  if (r >= 1.7) return 'phone'; // 9:16 … 9:21 vertical
  if (r >= 1.25 && r <= 1.45) return 'tablet'; // 3:4 vertical
  if (r >= 0.7 && r <= 0.8) return 'tablet'; // 4:3 horizontal
  if (r >= 0.5 && r < 0.7) return 'laptop'; // 16:10, 16:9
  return 'frame';
}

export function resolveDevice(item, group, dims) {
  return normalizeDevice(item?.device) ?? normalizeDevice(group?.device) ?? inferDevice(dims);
}

/**
 * Aplana la galería de un proyecto en una secuencia de capturas con su
 * dispositivo resuelto. `dimsOf(mediaId)` devuelve { width, height } o null.
 */
export function projectScreens(project, dimsOf = () => null) {
  return (project.gallery ?? []).flatMap((group) =>
    group.items.map((item) => {
      const dims = dimsOf(item.media) ?? {};
      return {
        ...item,
        group: group.label ?? null,
        device: resolveDevice(item, group, dims),
        width: dims.width ?? null,
        height: dims.height ?? null,
      };
    }),
  );
}
