# Portfolio de Valentino Chiappini — V3

Sitio personal: React 19 + Vite, prerenderizado a HTML estático y publicado en Firebase Hosting.
El diseño sigue la propuesta de `../Diseño/stitch_portfolio_v3_valentino_chiappini/`.

## Uso

```bash
npm ci
npm run dev       # desarrollo
npm run build     # imágenes + cliente + prerender → dist/
npm run preview   # servir dist/
npm run lint
```

El formulario de contacto usa EmailJS, protegido con reCAPTCHA v2. Copiá `.env.example` a `.env` y completá los valores (nunca subas `.env`). En `.env` va solo la clave del *sitio* de reCAPTCHA; la clave *secreta* se carga únicamente en EmailJS (plantilla → "Enable reCAPTCHA V2 verification"). Si falta `VITE_RECAPTCHA_SITE_KEY`, el formulario funciona sin la casilla.

## Estructura

```
src/
  data/
    portfolioData.js     textos ES/EN de todas las secciones
    projects/<slug>.js   un archivo por proyecto (se descubren solos)
    media.json           manifiesto de imágenes (generado por scripts/media-manifest.mjs)
  components/
    layout/              Navbar, Footer
    sections/            Hero, About, Projects, Experience, Skills, Contact
    about/               Statue (estatua 3D + órbita), bustScene.js (three.js), orbit.js
    projects/            Cover (capturas), CaseStudy (diálogo del caso)
    command/             CommandPalette (Ctrl/⌘ K)
    ui/                  Button, Icon, Picture, Reveal, BackgroundCanvas, SpotlightCard
  lib/motion.js          GSAP + ScrollTrigger + Lenis
  hooks/                 useDialog, useScrollSpy, useMediaQuery
public/
  media/                 capturas WebP en varios anchos
  models/busto.glb       busto de mármol (Poly Haven, CC0)
scripts/
  media-manifest.mjs     arma src/data/media.json
  prerender.mjs          inserta el HTML de React en dist/index.html
```

## Agregar un proyecto

1. Copiar las capturas a `public/media/projects/<slug>/` como `<nombre>-<ancho>.webp` (por ejemplo 360/540/780 para móvil y 640/1024/1440 para escritorio).
2. Crear `src/data/projects/<slug>.js` tomando como modelo `automotores.js`.
3. `npm run build`. El proyecto aparece en el carrusel, en el buscador y en el árbol de habilidades, cruzado por su `stack`.

Más detalle en [`redisenio/README.md`](redisenio/README.md).
