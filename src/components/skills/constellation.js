// Composición de la constelación de Skills (sin dependencias: se usa en el
// navegador, en el prerender y en los tests de Node).
//
// Cada categoría es una constelación propia: sus tecnologías se agrupan
// alrededor de una estrella principal (la de mayor experiencia) en una
// grilla hexagonal con leve desorden, y cada estrella ocupa la celda libre
// más cercana donde ni ella ni su nombre (ni el estado que aparece debajo
// al elegirla) tocan a otra. Nada está ubicado a mano: si se agregan tecnologías la
// constelación crece, y si se agregan categorías la grilla suma filas.
//
// Los trazos unen cada estrella con sus vecinas más cercanas (árbol de
// expansión mínima, que se ramifica en vez de formar una cadena) más un
// cierre en las constelaciones grandes, como en las cartas estelares.

export const GRID = {
  head: 100, // título y bajada de la categoría, cuando van arriba (celdas angostas)
  side: 216, // columna del título, cuando va al costado de la constelación
  sideFrom: 600, // ancho de celda desde el que el título va al costado
  hubH: 84, // alto aproximado del título con su bajada (en dos líneas)
  colGap: 56, // aire entre constelaciones de una misma fila
  rowGap: 56, // y entre filas
  inset: 24, // margen izquierdo de la constelación respecto del ancla
  twoColsFrom: 1240, // dos por fila solo si cada una tiene ancho para abrirse en 2D
};

const TIER_ORDER = { practice: 0, working: 1, learning: 2 };
// Ancho medio de un carácter del nombre según su jerarquía tipográfica
// (Space Grotesk a 21 / 18 / 16 px) y del estado (Space Mono 11.5 px, +tracking).
const NAME_CHAR = { practice: 11.8, working: 10.2, learning: 8.8 };
const TIER_W = 150; // estado más largo en ES/EN ("Conocimiento sólido", "Hands-on experience")
const PAD = { x: 22, y: 14 }; // aire mínimo entre cajas de estrellas vecinas

/** Caja que ocupa una estrella en (x, y): estrella a la izquierda, nombre y estado a la derecha. */
export function nodeBox(skill, x, y) {
  const nameW = skill.name.length * (NAME_CHAR[skill.tier] ?? 10) + 8;
  return { l: x - 16, r: x + 24 + Math.max(nameW, TIER_W), t: y - 17, b: y + 36 };
}

/** Rectángulo del nombre (lo que un trazo no debería cruzar). */
function nameBox(skill, x, y) {
  const nameW = skill.name.length * (NAME_CHAR[skill.tier] ?? 10) + 8;
  return { l: x + 14, r: x + 24 + nameW, t: y - 13, b: y + 13 };
}

const hit = (a, b, px = 0, py = 0) => a.l < b.r + px && b.l < a.r + px && a.t < b.b + py && b.t < a.b + py;

/** ¿El segmento p→q atraviesa el rectángulo? (muestreo: suficiente para elegir trazos) */
function crosses(p, q, box) {
  for (let i = 1; i < 12; i++) {
    const x = p[0] + ((q[0] - p[0]) * i) / 12;
    const y = p[1] + ((q[1] - p[1]) * i) / 12;
    if (x > box.l && x < box.r && y > box.t && y < box.b) return true;
  }
  return false;
}

/** Pseudoaleatorio estable a partir de un texto (para el leve desorden orgánico). */
function jitter(text, salt) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000 - 0.5;
}

/**
 * Ubica las tecnologías de una categoría alrededor de (0, 0) sin que se
 * toquen, dentro de un ancho máximo. La estrella principal va al centro y
 * las demás ocupan las celdas más cercanas de una grilla hexagonal (como un
 * panal: filas alternadas), con un leve corrimiento estable para que no se
 * lea como una grilla. `seed` gira la forma para que cada categoría sea
 * distinta. Devuelve posiciones relativas y la caja total.
 */
export function placeCluster(skills, maxW, seed = 0) {
  const order = skills
    .map((s, i) => ({ s, i }))
    .sort((a, b) => (TIER_ORDER[a.s.tier] ?? 3) - (TIER_ORDER[b.s.tier] ?? 3) || a.i - b.i)
    .map((o) => o.s);
  const half = maxW / 2;
  // Celdas: ancho del nombre más largo + aire; filas a media altura de caja.
  const widest = Math.max(...order.map((s) => nodeBox(s, 0, 0).r - nodeBox(s, 0, 0).l));
  const dx = widest / 2 + PAD.x / 2 + 6; // vecinos de filas alternas
  const dy = nodeBox(order[0], 0, 0).b - nodeBox(order[0], 0, 0).t + PAD.y + 4;
  const turn = seed * 2.1;
  const cells = [];
  const R = Math.ceil(Math.sqrt(order.length)) + 2;
  for (let j = -R * 2; j <= R * 2; j++) {
    for (let i = -R; i <= R; i++) {
      const cx = (2 * i + (Math.abs(j) % 2)) * dx;
      const cy = j * dy;
      // Elipse apaisada (los nombres son anchos) y un desempate que gira con `seed`.
      const d = Math.hypot(cx / 1.7, cy) + 0.001 * (((Math.atan2(cy, cx) - turn + 4 * Math.PI) % (2 * Math.PI)));
      cells.push({ cx, cy, d });
    }
  }
  cells.sort((a, b) => a.d - b.d);
  const placed = [];
  let c = 0;
  for (const s of order) {
    let spot = null;
    const w = nodeBox(s, 0, 0);
    for (; c < cells.length && !spot; c++) {
      const { cx, cy } = cells[c];
      // La celda marca el centro de la caja; la estrella va a su izquierda.
      const x = cx - (w.r + w.l) / 2 + jitter(s.name, 1) * 18;
      const y = cy + jitter(s.name, 2) * 10;
      const box = nodeBox(s, x, y);
      if (box.l < -half || box.r > half) continue;
      if (placed.some((p) => hit(box, p.box, PAD.x, PAD.y))) continue;
      spot = { s, x, y, box };
    }
    // Sin lugar en el ancho (nombre larguísimo): debajo de todo, alineado a la izquierda.
    if (!spot) {
      const bottom = Math.max(0, ...placed.map((p) => p.box.b));
      const x = -half + 16;
      const y = bottom + PAD.y + 17;
      spot = { s, x, y, box: nodeBox(s, x, y) };
    }
    placed.push(spot);
  }
  const bbox = {
    l: Math.min(...placed.map((p) => p.box.l)),
    r: Math.max(...placed.map((p) => p.box.r)),
    t: Math.min(...placed.map((p) => p.box.t)),
    b: Math.max(...placed.map((p) => p.box.b)),
  };
  return { placed, bbox };
}

/** Trazos de una constelación: árbol de expansión mínima + un cierre si es grande. */
function clusterEdges(nodes) {
  const n = nodes.length;
  if (n < 2) return [];
  const weight = (i, j) => {
    const p = [nodes[i].x, nodes[i].y];
    const q = [nodes[j].x, nodes[j].y];
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const cut = nodes.filter((o, k) => k !== i && k !== j && crosses(p, q, o.name)).length;
    const own = crosses(p, q, nodes[i].name) || crosses(p, q, nodes[j].name) ? 1 : 0;
    return d * (1 + 3 * cut + 0.6 * own);
  };
  const inTree = [0];
  const edges = [];
  while (inTree.length < n) {
    let best = null;
    for (const i of inTree) {
      for (let j = 0; j < n; j++) {
        if (inTree.includes(j)) continue;
        const w = weight(i, j);
        if (!best || w < best.w) best = { i, j, w };
      }
    }
    inTree.push(best.j);
    edges.push(best);
  }
  if (n >= 4) {
    const has = (i, j) => edges.some((e) => (e.i === i && e.j === j) || (e.i === j && e.j === i));
    const mean = edges.reduce((s, e) => s + e.w, 0) / edges.length;
    let loop = null;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (has(i, j)) continue;
        const w = weight(i, j);
        if (w <= mean * 1.35 && (!loop || w < loop.w)) loop = { i, j, w };
      }
    }
    if (loop) edges.push(loop);
  }
  return edges.map((e) => [nodes[e.i].s.name, nodes[e.j].s.name]);
}

/**
 * Layout completo del mapa para un ancho `w` (px).
 * `branches`: [{ id, skills: [{ name, tier }] }]; `bridges`: pares de
 * nombres unidos entre categorías (se ignoran si falta alguno).
 */
export function layoutConstellations(branches, w, bridges = []) {
  const cols = w >= GRID.twoColsFrom ? 2 : 1;
  const hubs = {};
  const stars = {};
  const boxes = {};
  const edges = [];
  let y = 0;
  for (let r = 0; r * cols < branches.length; r++) {
    const row = branches.slice(r * cols, r * cols + cols);
    // Una categoría sola en la última fila toma todo el ancho.
    const cellW = (w - GRID.colGap * (row.length - 1)) / row.length;
    let rowH = 0;
    row.forEach((b, c) => {
      const x0 = c * (cellW + GRID.colGap);
      hubs[b.id] = [x0 + 5, y + 9];
      // Con ancho: el título en una columna y la constelación a su derecha,
      // centrada en su área. Si no, el título arriba y la constelación debajo.
      const side = cellW >= GRID.sideFrom ? GRID.side : 0;
      const areaX = x0 + (side || GRID.inset);
      const areaW = cellW - (side || GRID.inset);
      const { placed, bbox } = placeCluster(b.skills, areaW, r * cols + c);
      // Al costado del título la constelación se acerca a él (un tercio del
      // aire libre a la izquierda) para que se lean como un solo grupo.
      const dx = areaX + Math.max(0, (areaW - (bbox.r - bbox.l)) * (side ? 0.3 : 0.5)) - bbox.l;
      const dy = y + (side ? 0 : GRID.head) - bbox.t;
      const nodes = placed.map((p) => {
        const x = p.x + dx;
        const yy = p.y + dy;
        stars[p.s.name] = [x, yy];
        boxes[p.s.name] = nodeBox(p.s, x, yy);
        return { s: p.s, x, y: yy, name: nameBox(p.s, x, yy) };
      });
      // Con el título arriba, el ancla se une con la estrella más cercana; al
      // costado, la constelación queda sola (el trazo cruzaría el título).
      if (!side && nodes.length) {
        const near = nodes.reduce((a, o) => (Math.hypot(o.x - x0, o.y - y) < Math.hypot(a.x - x0, a.y - y) ? o : a), nodes[0]);
        edges.push([`hub:${b.id}`, near.s.name]);
      }
      edges.push(...clusterEdges(nodes));
      rowH = Math.max(rowH, side ? Math.max(GRID.hubH, bbox.b - bbox.t) : GRID.head + (bbox.b - bbox.t));
    });
    y += rowH + GRID.rowGap;
  }
  const names = new Set(Object.keys(stars));
  for (const [a, b] of bridges) if (names.has(a) && names.has(b)) edges.push([a, b, 'bridge']);
  return {
    w,
    h: Math.round(y - GRID.rowGap + 24),
    hubs,
    side: w >= GRID.sideFrom,
    stars,
    boxes,
    edges: edges.map(([a, b, kind], i) => ({ id: `${a}~${b}`, a, b, i, bridge: kind === 'bridge' })),
  };
}
