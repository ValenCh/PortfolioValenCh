// Geometría del carrusel orbital de proyectos (sin dependencias: se usa en
// el navegador, en el prerender y en los tests de Node).
//
// Una hélice de paneles rodea al planeta. Para que la espiral sea continua
// con pocos proyectos, cada proyecto real se repite (copias): en la ventana
// del frente hay una sola instancia "real" de cada uno (interactiva y
// nítida); las demás son paneles tenues que completan la órbita. Como el
// período es un múltiplo exacto de la cantidad de proyectos, el giro es
// continuo y una copia solo "salta" detrás del planeta, donde no se ve.
//
// La posición continua `s` se mide respecto del cursor: s = 0 es el frente,
// donde está la placa del proyecto activo; s > 0 queda a la derecha y más
// abajo (el siguiente), s < 0 a la izquierda y más arriba. Avanzar suma 1 al
// cursor: todo el anillo gira una estación hacia la izquierda.

/** Ancho de ventana desde el que el texto va en columna junto al escenario. */
export const SPLIT_MIN = 1080;
/** Alto que la navegación ocupa al pie del escenario en la composición apilada. */
export const NAV_SPACE = 68;
/** Proporción alto/ancho de la placa del proyecto activo. */
export const PLATE_RATIO = 0.64;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const clamp01 = (v) => clamp(v, 0, 1);
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const wrap = (v, m) => ((v % m) + m) % m;
const DEG = 180 / Math.PI;

/** Copias máximas de cada proyecto (unos 16 paneles en total). */
export function copiesFor(n) {
  return Math.max(1, Math.round(16 / Math.max(n, 1)));
}

/**
 * Ventana [lo, hi) de posiciones "reales": con 4 proyectos, dos a un lado,
 * el activo y uno al otro. Sus bordes caen a media estación.
 */
export function restRange(n) {
  const lo = -Math.ceil((n - 1) / 2) - 0.5;
  return [lo, lo + n];
}

/** Posición `s` del proyecto i (dentro de la ventana real) para un cursor. */
export function offsetOf(i, cursor, n) {
  const [lo] = restRange(n);
  return wrap(i - cursor - lo, n) + lo;
}

/** Estaciones a recorrer para ir de `from` a `to` (positivo = avanzar). */
export function stepsTo(from, to, n) {
  return offsetOf(to, from, n);
}

/** Posición `s` del panel e (copia c del proyecto i: e = c·n + i) en un anillo de m paneles. */
export function ringOffset(e, cursor, m) {
  return wrap(e - cursor + m / 2, m) - m / 2;
}

/**
 * Parámetros de la composición para un escenario de w × h píxeles.
 * `split`: el texto va en una columna a la izquierda y la órbita ocupa el
 * resto; si no, la órbita ocupa todo el ancho y el texto va debajo.
 */
export function computeGeo(w, h, split = false, n = 4) {
  const want = split ? 16 : w >= 600 ? 12 : 8;
  const m = n * clamp(Math.round(want / Math.max(n, 1)), 1, copiesFor(n));
  let x0, cx, cy, rp, rx, plateW, plateBottom, cardW, col;
  if (split) {
    col = clamp(w * 0.31, 300, 360);
    x0 = col + 24;
    const sw = w - x0;
    cx = x0 + sw * 0.48;
    cy = h * 0.3;
    rp = Math.min(h * 0.23, sw * 0.21);
    rx = sw * 0.43;
    plateW = clamp(sw * 0.6, 340, 500);
    plateBottom = h - Math.max(48, h * 0.13); // la placa sube: se ve entera sobre el planeta
    cardW = clamp(sw * 0.15, 90, 118);
  } else {
    col = w;
    x0 = 0;
    cx = w / 2;
    cy = h * (w >= 600 ? 0.33 : 0.31);
    rp = Math.min(h * 0.235, w * 0.27);
    rx = w * (w >= 600 ? 0.42 : 0.44);
    plateW = w >= 600 ? Math.min(w * 0.6, 470) : w * 0.74;
    plateBottom = h - NAV_SPACE;
    cardW = w >= 600 ? clamp(w * 0.17, 96, 128) : clamp(w * 0.26, 80, 104);
  }
  const plateH = plateW * PLATE_RATIO;
  const plateY = plateBottom - plateH / 2;
  const rz = rx * 0.6;
  const persp = rz * 4.2;
  const q0 = persp / (persp - rz);
  const front = plateY - cy; // cuánto baja el frente de la hélice respecto del planeta
  return {
    split, w, h, m, n, x0, col, cx, cy, rp, rx, rz, persp,
    tilt: front / (rz * q0),
    // Hueco angular alrededor del frente: la placa ocupa ese lugar y los
    // vecinos quedan a sus lados, visibles.
    gap: split ? 0.95 : 1.02,
    dy: h * (split ? 0.04 : 0.036), // paso vertical de la hélice por estación
    plateW, plateH, plateY,
    cardW,
    cardH: cardW * 0.625,
    margin: 4,
  };
}

/** Ángulo (radianes) de la estación `s`: lineal salvo el hueco del frente. */
export function angleOf(s, g) {
  const a = Math.abs(s);
  const rest = (Math.PI - g.gap) / (g.m / 2 - 1);
  return Math.sign(s) * (a <= 1 ? a * g.gap : g.gap + (a - 1) * rest);
}

/** Punto de la hélice en `s`, proyectado al escenario. */
export function pose(s, g, radius = 1) {
  const th = angleOf(s, g);
  const X = g.rx * radius * Math.sin(th);
  const Z = g.rz * radius * Math.cos(th);
  const q = g.persp / (g.persp - Z);
  return { x: g.cx + X * q, y: g.cy + (s * g.dy + Z * g.tilt) * q, z: Z, q, th };
}

/**
 * Estado visual del panel en `s`: posición, escala por profundidad, giro
 * según la tangente de la hélice, cuánto es "real" (dentro de la ventana
 * del frente) y opacidad. En el frente se oculta: ahí está la placa.
 */
export function cardState(s, g) {
  const p = pose(s, g);
  const [lo, hi] = restRange(g.n);
  const a = Math.abs(s);
  const real = clamp01(Math.min(s - lo, hi - s) / 0.5 + 0.5);
  const near = (p.z / g.rz + 1) / 2; // 0 = fondo, 1 = frente
  const depth = 0.35 + 0.65 * near;
  const hide = smooth(0.2, 0.8, a);
  const seam = clamp01((g.m / 2 - a) / 0.7); // el salto de copia ocurre detrás
  const scale = clamp(p.q, 0.6, 1.4) * 0.86;
  const halfW = (g.cardW * scale) / 2;
  const halfH = (g.cardH * scale) / 2;
  // Inclinación según la pendiente de la hélice en pantalla.
  const p1 = pose(s + 0.05, g);
  const p0 = pose(s - 0.05, g);
  let slope = Math.atan2(p1.y - p0.y, p1.x - p0.x) * DEG;
  if (slope > 90) slope -= 180;
  if (slope < -90) slope += 180;
  return {
    x: clamp(p.x, g.x0 + g.margin + halfW, g.w - g.margin - halfW),
    y: clamp(p.y, g.margin + halfH, g.h - g.margin - halfH),
    scale,
    rot: p.th * DEG * 0.62,
    tiltZ: clamp(slope * 0.45, -14, 14),
    real,
    depth,
    opacity: (0.3 + 0.7 * depth) * (0.5 + 0.5 * real) * hide * seam,
    interactive: real > 0.75 && hide > 0.6,
    back: p.z < 0,
    zIndex: p.z < 0 ? 1 : 4 + Math.round(p.q * 10),
  };
}

const f = (v) => v.toFixed(1);

/**
 * Trazos de la hélice divididos en tramos con opacidad propia: los de atrás
 * se dibujan debajo del planeta y los del frente encima.
 */
export function ringStrokes(g, { radius = 1, step = 0.04, chunk = 5, turns = 1.08, lift = 0 } = {}) {
  const half = (g.m * turns) / 2;
  const pts = [];
  for (let s = -half; s <= half + 1e-6; s += step) {
    const p = pose(s, g, radius);
    const fade = clamp01((s + half) / 1.5) * clamp01((half - s) / 1.5);
    pts.push({ ...p, y: p.y + lift * p.q, s, fade });
  }
  const back = [];
  const front = [];
  for (let i = 0; i < pts.length - 1; i += chunk) {
    const seg = pts.slice(i, Math.min(i + chunk + 1, pts.length));
    const mid = seg[Math.floor(seg.length / 2)];
    const d = seg.map((p, j) => `${j ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`).join('');
    const isBack = mid.z < 0;
    const o = mid.fade * (isBack ? 0.4 : 1) * (0.35 + 0.65 * ((mid.z / g.rz + 1) / 2));
    (isBack ? back : front).push({ d, o: Number(o.toFixed(3)), s: mid.s });
  }
  return { back, front };
}

/** Puntos de luz de la hélice, a mitad de camino entre paneles. */
export function sparks(g) {
  const out = [];
  for (let k = 0; k < g.m; k++) {
    const s = k - g.m / 2 + 0.5;
    const p = pose(s, g);
    out.push({ s, x: Number(f(p.x)), y: Number(f(p.y)), back: p.z < 0, near: Math.abs(s) < 2 });
  }
  return out;
}
