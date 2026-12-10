import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inferDevice, normalizeDevice, resolveDevice, projectScreens } from './device.js';

test('normaliza los nombres históricos del esquema', () => {
  assert.equal(normalizeDevice('browser'), 'laptop');
  assert.equal(normalizeDevice('phone'), 'phone');
  assert.equal(normalizeDevice('desktop'), 'desktop');
  assert.equal(normalizeDevice('tostadora'), null);
  assert.equal(normalizeDevice(undefined), null);
});

test('deduce el dispositivo por la proporción de la captura', () => {
  assert.equal(inferDevice({ width: 780, height: 1688 }), 'phone');
  assert.equal(inferDevice({ width: 1440, height: 900 }), 'laptop');
  assert.equal(inferDevice({ width: 1920, height: 1080 }), 'laptop');
  assert.equal(inferDevice({ width: 1536, height: 2048 }), 'tablet');
  assert.equal(inferDevice({ width: 1024, height: 768 }), 'tablet');
  assert.equal(inferDevice({ width: 1000, height: 1000 }), 'frame');
  assert.equal(inferDevice({}), 'frame');
});

test('el metadato explícito gana a la proporción', () => {
  const dims = { width: 820, height: 622 };
  assert.equal(resolveDevice({ device: 'frame' }, { device: 'browser' }, dims), 'frame');
  assert.equal(resolveDevice({}, { device: 'browser' }, dims), 'laptop');
  assert.equal(resolveDevice({}, {}, dims), 'tablet');
  assert.equal(resolveDevice({ device: 'inexistente' }, { device: 'phone' }, dims), 'phone');
});

test('aplana la galería conservando grupo, medidas y dispositivo', () => {
  const project = {
    gallery: [
      { id: 'a', label: 'Web', device: 'browser', items: [{ media: 'x' }, { media: 'y', device: 'desktop' }] },
      { id: 'b', label: 'Móvil', items: [{ media: 'z' }] },
    ],
  };
  const dims = { x: { width: 1440, height: 900 }, z: { width: 780, height: 1688 } };
  const screens = projectScreens(project, (id) => dims[id]);
  assert.deepEqual(
    screens.map((s) => [s.media, s.device, s.group]),
    [
      ['x', 'laptop', 'Web'],
      ['y', 'desktop', 'Web'],
      ['z', 'phone', 'Móvil'],
    ],
  );
  assert.equal(screens[1].width, null);
  assert.deepEqual(projectScreens({ gallery: [] }), []);
});
