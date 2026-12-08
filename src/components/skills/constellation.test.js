// Tests de la composición de Skills: `npm test` (node:test, sin dependencias).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layoutConstellations } from './constellation.js';
import { skills } from '../../data/portfolioData.js';

const real = skills.branches;
const tiers = ['practice', 'working', 'learning'];
const synth = (cats, per, len = 8) =>
  Array.from({ length: cats }, (_, c) => ({
    id: `c${c}`,
    skills: Array.from({ length: per }, (_, k) => ({ name: `Tec ${c}-${k} ${'x'.repeat((k * 3) % len)}`, tier: tiers[k % 3] })),
  }));

const overlap = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;

function check(branches, w) {
  const lay = layoutConstellations(branches, w, [['JavaScript', 'Node.js']]);
  const names = branches.flatMap((b) => b.skills.map((s) => s.name));
  assert.equal(Object.keys(lay.stars).length, names.length, 'todas las tecnologías tienen lugar');
  for (let i = 0; i < names.length; i++) {
    const a = lay.boxes[names[i]];
    assert.ok(a.l >= -1 && a.r <= w + 1, `${names[i]} dentro del ancho (${w}px)`);
    assert.ok(a.b <= lay.h, `${names[i]} dentro del alto`);
    for (let j = i + 1; j < names.length; j++) assert.ok(!overlap(a, lay.boxes[names[j]]), `${names[i]} × ${names[j]} (${w}px)`);
  }
  return lay;
}

test('datos reales: ninguna estrella, nombre ni estado se superpone, en anchos de tablet y escritorio', () => {
  for (const w of [640, 720, 828, 1000]) check(real, w);
});

test('cada categoría es una constelación ramificada, no una cadena', () => {
  const lay = check(real, 720);
  for (const b of real) {
    const inside = new Set(b.skills.map((s) => s.name));
    const own = lay.edges.filter((e) => inside.has(e.a) && inside.has(e.b));
    // Conectada: al menos n-1 trazos que alcanzan a todas.
    assert.ok(own.length >= b.skills.length - 1);
    const seen = new Set([b.skills[0].name]);
    for (let k = 0; k < own.length; k++) for (const e of own) if (seen.has(e.a) || seen.has(e.b)) seen.add(e.a).add(e.b);
    assert.equal(seen.size, inside.size, `${b.id} conectada`);
    // No es una única cadena: alguna estrella tiene 3 o más trazos, o hay un ciclo.
    const degree = {};
    own.forEach((e) => ((degree[e.a] = (degree[e.a] ?? 0) + 1), (degree[e.b] = (degree[e.b] ?? 0) + 1)));
    if (b.skills.length >= 4) assert.ok(Math.max(...Object.values(degree)) >= 3 || own.length >= b.skills.length, `${b.id} ramificada`);
    // Distribución en 2D: varía en x y en y.
    const xs = b.skills.map((s) => lay.stars[s.name][0]);
    const ys = b.skills.map((s) => lay.stars[s.name][1]);
    assert.ok(Math.max(...ys) - Math.min(...ys) > 60 && Math.max(...xs) - Math.min(...xs) > 60);
  }
});

test('la estrella principal de cada constelación es la de mayor experiencia', () => {
  const lay = check(real, 720);
  for (const b of real) {
    const pts = b.skills.map((s) => ({ s, p: lay.stars[s.name] }));
    const cx = pts.reduce((a, o) => a + o.p[0], 0) / pts.length;
    const cy = pts.reduce((a, o) => a + o.p[1], 0) / pts.length;
    const top = pts.find((o) => o.s.tier === 'practice');
    if (!top) continue;
    const dTop = Math.hypot(top.p[0] - cx, top.p[1] - cy);
    const far = Math.max(...pts.map((o) => Math.hypot(o.p[0] - cx, o.p[1] - cy)));
    assert.ok(dTop < far, `${b.id}: la principal no queda en el borde`);
  }
});

test('escala: más tecnologías y más categorías crecen en alto, sin superponerse', () => {
  const base = check(synth(3, 5), 720).h;
  const more = check(synth(3, 12, 14), 720);
  const cats = check(synth(7, 6, 10), 720);
  assert.ok(more.h > base && cats.h > base);
  check(synth(5, 9, 18), 640);
  check(synth(2, 15, 20), 1000);
});

test('los puentes solo se dibujan si existen las dos tecnologías', () => {
  const lay = layoutConstellations(real, 720, [['JavaScript', 'Node.js'], ['React', 'Inexistente']]);
  assert.ok(lay.edges.some((e) => e.bridge && e.a === 'JavaScript'));
  assert.ok(!lay.edges.some((e) => e.b === 'Inexistente'));
});
