// Planeta del carrusel de proyectos (three.js puro, importado de forma
// diferida desde Projects.jsx). La superficie es procedural (ruido 3D en el
// shader): no descarga texturas y no tiene costuras. Se dibuja con cámara
// ortográfica dentro de un lienzo cuadrado; el halo exterior es una segunda
// esfera, por detrás, con un degradé de Fresnel.
import {
  BackSide,
  Mesh,
  NormalBlending,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  WebGLRenderer,
} from 'three';

/** Margen del lienzo alrededor del planeta (radio 1) para que entre el halo. */
export const PLANET_EXTENT = 1.34;

// Ruido simplex 3D (Ashima Arts / Stefan Gustavson, licencia MIT).
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){
  float v=0.0;float a=0.5;
  for(int i=0;i<4;i++){v+=a*snoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=0.5;}
  return v;
}
`;

const planetVertex = /* glsl */ `
varying vec3 vN;
varying vec3 vP;
void main(){
  vP = position;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Colores en valores de pantalla (sRGB): roca gris oscura con mares más
// oscuros y cráteres tenues, luz clave cálida desde arriba a la izquierda y
// contraluz ámbar en el borde.
const planetFragment = /* glsl */ `
${NOISE}
varying vec3 vN;
varying vec3 vP;
float crater(vec3 p){
  // Celdas de ruido convertidas en cuencos: borde claro, fondo oscuro.
  float n = snoise(p);
  return smoothstep(0.55, 0.75, n) - 0.6 * smoothstep(0.75, 0.95, n);
}
void main(){
  vec3 N = normalize(vN);
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 p = vP;
  float maria = smoothstep(-0.15, 0.45, fbm(p * 1.4 + 2.0));
  float rough = fbm(p * 6.5 + 4.0) * 0.5 + 0.5;
  float cr = crater(p * 5.0) * 0.6 + crater(p * 11.0 + 7.0) * 0.35;

  vec3 rock = vec3(0.30, 0.29, 0.28);
  vec3 sea = vec3(0.12, 0.115, 0.12);
  vec3 col = mix(rock, sea, maria * 0.85);
  col *= 0.72 + 0.45 * rough;
  col += cr * 0.08;

  vec3 L = normalize(vec3(-0.6, 0.55, 0.58));
  float ndl = dot(N, L);
  float diff = smoothstep(-0.35, 0.95, ndl);
  vec3 lit = col * (0.06 + 1.25 * diff) * vec3(1.0, 0.95, 0.88);

  vec3 amber = vec3(0.937, 0.788, 0.584);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  float back = smoothstep(-0.3, 0.9, dot(N, normalize(vec3(0.8, -0.2, -0.2))));
  lit += amber * fres * (0.35 + 0.65 * max(ndl, 0.0));
  lit += amber * fres * back * 0.4;
  lit += amber * 0.035 * (1.0 - smoothstep(0.0, 0.35, abs(ndl)));

  gl_FragColor = vec4(lit, 1.0);
}
`;

const haloVertex = /* glsl */ `
varying vec3 vN;
void main(){
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const haloFragment = /* glsl */ `
varying vec3 vN;
void main(){
  // Cara trasera: dot(vN, V) va de 0 (borde exterior) a negativo (junto al planeta).
  float k = clamp(-dot(vN, vec3(0.0, 0.0, 1.0)) / 0.62, 0.0, 1.0);
  float i = k * k * k;
  float d = dot(normalize(vN.xy + 1e-5), normalize(vec2(-0.6, 0.5)));
  float side = 0.4 + 0.6 * (d * 0.5 + 0.5);
  gl_FragColor = vec4(vec3(0.937, 0.788, 0.584), i * 0.55 * side);
}
`;

export function createPlanetScene(canvas, { size, dpr }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(dpr);
  renderer.setSize(size, size, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const e = PLANET_EXTENT;
  const camera = new OrthographicCamera(-e, e, e, -e, 0.1, 10);
  camera.position.set(0, 0, 4);

  const geometry = new SphereGeometry(1, 96, 64);
  const planetMat = new ShaderMaterial({ vertexShader: planetVertex, fragmentShader: planetFragment });
  const planet = new Mesh(geometry, planetMat);
  // Eje apenas inclinado.
  planet.rotation.z = 0.2;
  planet.rotation.x = 0.18;

  const haloMat = new ShaderMaterial({
    vertexShader: haloVertex,
    fragmentShader: haloFragment,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
  });
  const halo = new Mesh(geometry, haloMat);
  halo.scale.setScalar(1.22);

  scene.add(halo, planet);

  return {
    /** Ángulo de rotación propia (radianes). */
    setSpin(a) {
      planet.rotation.y = a;
    },
    setSize(s, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(s, s, false);
    },
    render() {
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      planetMat.dispose();
      haloMat.dispose();
      renderer.dispose();
    },
  };
}
