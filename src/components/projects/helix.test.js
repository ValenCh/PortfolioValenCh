// Tests de la geometría del carrusel orbital: `npm test` (node:test, sin dependencias).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardState, computeGeo, copiesFor, offsetOf, pose, restRange, ringOffset, stepsTo } from './helix.js';

const N = 4;
const split = computeGeo(1104, 660, true, N);
const tablet = computeGeo(688, 620, false, N);
const phone = computeGeo(350, 450, false, N);
const all = [split, tablet, phone];

test('la hélice tiene ~16 paneles en escritorio y menos en pantallas chicas, siempre múltiplo de los proyectos', () => {
  assert.equal(copiesFor(4), 4);
  assert.equal(split.m, 16);
  assert.equal(tablet.m, 12);
  assert.equal(phone.m, 8);
  assert.equal(computeGeo(1104, 700, true, 5).m % 5, 0);
});

test('ventana real: con 4 proyectos quedan dos a un lado, el activo y uno al otro', () => {
  assert.deepEqual(restRange(4), [-2.5, 1.5]);
  assert.deepEqual([0, 1, 2, 3].map((i) => offsetOf(i, 0, N)), [0, 1, -2, -1]);
});

test('cada proyecto tiene exactamente una copia dentro de la ventana real', () => {
  const [lo, hi] = restRange(N);
  for (const g of all) {
    for (let c = -5; c <= 5; c += 0.25) {
      for (let i = 0; i < N; i++) {
        const inside = [];
        for (let k = 0; k < g.m / N; k++) {
          const s = ringOffset(k * N + i, c, g.m);
          if (s >= lo && s < hi) inside.push(s);
        }
        assert.equal(inside.length, 1, `m=${g.m} cursor=${c} proyecto=${i}`);
        assert.ok(Math.abs(inside[0] - offsetOf(i, c, N)) < 1e-9);
      }
    }
  }
});

test('stepsTo elige el recorrido más corto dentro de la ventana', () => {
  assert.equal(stepsTo(0, 1, N), 1);
  assert.equal(stepsTo(0, 3, N), -1);
  assert.equal(stepsTo(0, 2, N), -2);
  assert.equal(stepsTo(3, 0, N), 1);
  assert.equal(stepsTo(2, 2, N), 0);
});

test('el giro es continuo: los paneles solo saltan detrás del planeta, invisibles', () => {
  for (const g of all) {
    for (let e = 0; e < g.m; e++) {
      for (let c = 0; c < 4; c += 0.01) {
        const a = ringOffset(e, c, g.m);
        const b = ringOffset(e, c + 0.01, g.m);
        if (Math.abs(a - b) > 0.5) {
          assert.ok(pose(a, g).z < 0, 'el salto ocurre atrás');
          assert.ok(cardState(a, g).opacity < 0.05 && cardState(b, g).opacity < 0.05);
        } else {
          const pa = cardState(a, g);
          const pb = cardState(b, g);
          assert.ok(Math.hypot(pa.x - pb.x, pa.y - pb.y) < 14, `m=${g.m} e=${e} c=${c.toFixed(2)}`);
        }
      }
    }
  }
});

test('es una hélice: profundidad, perspectiva y alturas distintas a cada lado', () => {
  for (const g of all) {
    const f = pose(0, g);
    const b = pose(g.m / 2 - 0.01, g);
    assert.ok(f.z > 0 && b.z < 0);
    assert.ok(f.y > g.cy && b.y < f.y, 'el frente baja, el fondo sube');
    assert.ok(f.q > b.q, 'perspectiva: el frente es más grande');
    const r = pose(2, g);
    const l = pose(-2, g);
    assert.ok(r.y - l.y > 2 * g.dy, 'el lado del siguiente queda más abajo');
  }
});

test('el siguiente proyecto está a la derecha (swipe a la izquierda lo trae)', () => {
  for (const g of all) {
    assert.ok(pose(1, g).x > g.cx && pose(-1, g).x < g.cx);
  }
});

test('la placa ocupa el frente y los vecinos reales asoman a sus lados, nítidos e interactivos', () => {
  for (const g of all) {
    assert.equal(cardState(0, g).opacity, 0);
    assert.ok(Math.abs(pose(0, g).y - g.plateY) < 1e-6, 'el frente de la hélice pasa por la placa');
    for (const s of [-2, -1, 1]) {
      const c = cardState(s, g);
      assert.ok(c.interactive && c.real === 1, `m=${g.m} s=${s}`);
      const half = (g.cardW * c.scale) / 2;
      const outside = Math.max(c.x + half - (g.cx + g.plateW / 2), g.cx - g.plateW / 2 - (c.x - half));
      assert.ok(outside > 24 || c.y < g.plateY - g.plateH / 2, `m=${g.m} s=${s}: visible fuera de la placa`);
    }
    const ghost = cardState(g.m / 2 - 1, g);
    assert.ok(!ghost.interactive && ghost.real === 0 && ghost.opacity < 0.5);
  }
});

test('los paneles y la placa nunca se salen del escenario ni invaden la columna de texto', () => {
  for (const g of all) {
    for (let s = -g.m / 2; s < g.m / 2; s += 0.1) {
      const c = cardState(s, g);
      const half = (g.cardW * c.scale) / 2;
      assert.ok(c.x - half >= g.x0 && c.x + half <= g.w, `m=${g.m} s=${s.toFixed(1)}`);
    }
    assert.ok(g.cx - g.plateW / 2 >= g.x0 && g.cx + g.plateW / 2 <= g.w);
    assert.ok(g.plateY + g.plateH / 2 <= g.h);
  }
});
