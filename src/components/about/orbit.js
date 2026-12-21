// Geometría compartida entre la escena 3D (three.js) y las etiquetas DOM.
// Las etiquetas se posicionan con esta proyección propia, idéntica a la
// cámara de three, así funcionan igual con WebGL o con la imagen fija.

// Proporción fija del escenario: la imagen fija se renderiza con la misma.
export const STAGE_ASPECT = 680 / 560;

export const CAMERA = {
  position: [0, 0.5, 1.5],
  target: [0, 0.3, 0],
  fov: 30, // vertical, en grados
};

// Halo alrededor de la cabeza: círculo inclinado (el frente sube, la parte
// de atrás baja y queda oculta detrás de la cabeza). Las ideas viven afuera.
export const RING = {
  center: [0, 0.5, -0.01],
  radiusX: 0.17,
  radiusZ: 0.15,
  tilt: 0.42, // radianes alrededor del eje X
};

// Punto de la cabeza donde nacen los filamentos.
export const HEAD = [0, 0.43, 0.02];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};

const forward = norm(sub(CAMERA.target, CAMERA.position));
const right = norm(cross(forward, [0, 1, 0]));
const up = cross(right, forward);
const focal = 1 / Math.tan((CAMERA.fov * Math.PI) / 360);

/** Proyecta un punto 3D a píxeles del escenario (w × h). */
export function project(p, w, h) {
  const d = sub(p, CAMERA.position);
  const z = dot(d, forward);
  const x = (dot(d, right) * focal) / (w / h) / z;
  const y = (dot(d, up) * focal) / z;
  return { x: ((x + 1) / 2) * w, y: ((1 - y) / 2) * h, depth: z };
}

/** Punto del halo para un ángulo (0 = frente, hacia la cámara). */
export function ringPoint(angle) {
  const lx = Math.sin(angle) * RING.radiusX;
  const lz = Math.cos(angle) * RING.radiusZ;
  // Inclinación alrededor de X: el frente (+z) sube.
  const y = lz * Math.sin(RING.tilt);
  const z = lz * Math.cos(RING.tilt);
  return [RING.center[0] + lx, RING.center[1] + y, RING.center[2] + z];
}

/** Ángulo normalizado a (-π, π]. */
export function wrap(a) {
  const t = Math.PI * 2;
  return ((((a + Math.PI) % t) + t) % t) - Math.PI;
}
