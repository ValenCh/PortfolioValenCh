# Portfolio de Valentino Chiappini — V3

Sitio personal de una sola página, bilingüe (ES/EN): React 19 + Vite 8, prerenderizado a HTML estático y publicado en Firebase Hosting. Animaciones con GSAP y Lenis; 3D con three.js (busto de mármol en "Sobre mí" y planeta procedural en "Proyectos"), cargado solo cuando la sección se acerca.

## Uso

Requiere Node `^20.19` o `>=22.12` (lo exige Vite 8).

```bash
npm ci
npm run dev       # desarrollo
npm run build     # imágenes + cliente + prerender → dist/
npm run preview   # servir dist/
npm run lint
npm test          # tests de geometría (node --test)
```

El formulario de contacto usa EmailJS, protegido con reCAPTCHA v2. Copiá `.env.example` a `.env` y completá los valores (nunca subas `.env`). En `.env` va solo la clave del *sitio* de reCAPTCHA; la clave *secreta* se carga únicamente en EmailJS (plantilla → "Enable reCAPTCHA V2 verification"). Si falta `VITE_RECAPTCHA_SITE_KEY`, el formulario funciona sin la casilla.

## Estructura

```
src/
  main.jsx · App.jsx     hidratación, secciones, caso de estudio y paleta ⌘K
  entry-server.jsx       render para el prerender + JSON-LD
  data/
    portfolioData.js     textos ES/EN de todas las secciones
    projects/<slug>.js   un archivo por proyecto (se descubren solos)
    media.json           manifiesto de imágenes (generado por scripts/media-manifest.mjs)
  components/
    layout/              Navbar, Footer
    sections/            Hero, About, Projects, Experience, Skills, Contact
    about/               Statue (busto 3D + ideas en órbita), bustScene.js (three.js), orbit.js
    projects/            Cover (capturas), CaseStudy (diálogo), helix.js (carrusel en hélice),
                         planetScene.js (planeta three.js)
    skills/              constellation.js (distribución de las constelaciones)
    command/             CommandPalette (Ctrl/⌘ K)
    ui/                  Button, Icon, Picture, Reveal, BackgroundCanvas, SpotlightCard
  context/               LanguageContext (ES/EN)
  hooks/                 useDialog, useMediaQuery, useScrollSpy, useSoundEffects, useViewportFit
  lib/                   motion.js (GSAP + ScrollTrigger + Lenis), showProject.js, recaptcha.js
  styles/                tokens.css, globals.css, fonts.css
public/
  media/                 capturas WebP en varios anchos
  models/busto.glb       busto de mármol (Poly Haven, CC0)
scripts/
  media-manifest.mjs     arma src/data/media.json
  prerender.mjs          inserta el HTML de React en dist/index.html, robots.txt y sitemap.xml
docs/                    documentación técnica (arquitectura, decisiones, problemas, roadmap)
```

Los tests (`*.test.js`) están junto a la lógica que prueban: `projects/helix.test.js` y `skills/constellation.test.js`.

## Agregar un proyecto

1. Copiar las capturas a `public/media/projects/<slug>/` como `<nombre>-<ancho>.webp` (por ejemplo 360/540/780 para móvil y 640/1024/1440 para escritorio).
2. Crear `src/data/projects/<slug>.js` tomando como modelo `automotores.js`. Con `locked: true` se muestra con candado y sin caso de estudio. Para una sola imagen que no es captura de pantalla, usar `cover.layout: 'single'`; sin capturas, `cover.media: []` muestra "Capturas en preparación". En el caso de estudio cada captura se muestra dentro de un dispositivo: lo define `device` del grupo de `gallery` (`phone`, `tablet`, `browser`/`laptop`, `desktop`, `frame`) o, para una captura puntual, `device` en el ítem; sin ninguno se deduce de la proporción de la imagen.
3. `npm run build`. El proyecto aparece en el carrusel, en el buscador, en el caso de estudio y en las constelaciones de Skills, cruzado por su `stack`.

## Documentación

Arquitectura, decisiones técnicas, problemas conocidos y tareas pendientes: [`docs/PROJECT_MEMORY.md`](docs/PROJECT_MEMORY.md).
