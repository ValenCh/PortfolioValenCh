// Escena 3D del busto (three.js puro, sin React Three Fiber para que el
// chunk sea más chico). Se importa de forma diferida desde Statue.jsx.
// Modelo: "Marble Bust 01" de Poly Haven (CC0), optimizado con
// glTF-Transform (meshopt + texturas WebP).
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  LineBasicMaterial,
  LineDashedMaterial,
  LineLoop,
  Mesh,
  PerspectiveCamera,
  PointLight,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { CAMERA, RING } from './orbit';

const AMBER = new Color('#efc995');

// Anillo en coordenadas locales (plano XZ); el grupo lo ubica e inclina como RING.
function ringLine(rx, rz, material) {
  const pts = [];
  for (let i = 0; i < 128; i++) {
    const a = (i / 128) * Math.PI * 2;
    pts.push(new Vector3(Math.sin(a) * rx, 0, Math.cos(a) * rz));
  }
  const line = new LineLoop(new BufferGeometry().setFromPoints(pts), material);
  if (material.isLineDashedMaterial) line.computeLineDistances();
  return line;
}

export async function createBustScene(canvas, { width, height, dpr }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: false });
  renderer.setPixelRatio(dpr);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(CAMERA.fov, width / height, 0.05, 20);
  camera.position.set(...CAMERA.position);
  camera.lookAt(new Vector3(...CAMERA.target));

  // Iluminación de galería: clave cálida lateral, contraluz ámbar y relleno frío muy suave.
  scene.add(new AmbientLight(0xe8e4dc, 0.42));
  const key = new DirectionalLight(0xfff3e4, 2.1);
  key.position.set(-1.2, 1.4, 1.1);
  scene.add(key);
  const rim = new DirectionalLight(AMBER, 1.5);
  rim.position.set(1.3, 0.9, -1.2);
  scene.add(rim);
  const fill = new DirectionalLight(0xb4c2d4, 0.45);
  fill.position.set(1.2, 0.2, 1.4);
  scene.add(fill);
  const glow = new PointLight(AMBER, 0.35, 2, 2);
  glow.position.set(0, 0.62, 0.35);
  scene.add(glow);

  // Halo: anillo fijo + anillo punteado que gira despacio sobre su plano.
  const rings = new Group();
  rings.position.set(...RING.center);
  rings.rotation.x = -RING.tilt;
  rings.add(ringLine(RING.radiusX, RING.radiusZ, new LineBasicMaterial({ color: AMBER, transparent: true, opacity: 0.32 })));
  const r = ((RING.radiusX + RING.radiusZ) / 2) * 1.14;
  const dashed = ringLine(r, r, new LineDashedMaterial({ color: AMBER, transparent: true, opacity: 0.22, dashSize: 0.012, gapSize: 0.022 }));
  rings.add(dashed);
  scene.add(rings);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync('/models/busto.glb');
  const bust = gltf.scene;
  bust.traverse((o) => {
    if (o instanceof Mesh) {
      o.material.color = new Color('#f4f1ec');
      o.material.roughness = 0.58;
      o.material.envMapIntensity = 0;
    }
  });
  // Pivote en el eje vertical del busto para girar sobre sí mismo.
  const pivot = new Group();
  pivot.add(bust);
  scene.add(pivot);

  return {
    /** yaw / pitch en radianes. */
    setPose(yaw, pitch) {
      pivot.rotation.y = yaw;
      pivot.rotation.x = pitch;
    },
    /** Giro del anillo punteado (radianes). */
    setSpin(angle) {
      dashed.rotation.y = angle;
    },
    setSize(w, h, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    render() {
      renderer.render(scene, camera);
    },
    dispose() {
      bust.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          Object.values(o.material).forEach((v) => v?.isTexture && v.dispose());
          o.material.dispose();
        }
      });
      rings.children.forEach((l) => {
        l.geometry.dispose();
        l.material.dispose();
      });
      renderer.dispose();
    },
  };
}
