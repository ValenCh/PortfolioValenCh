# Arquitectura

> Última revisión: 2026-12-08, contra la rama `cvV3` con el rediseño ya confirmado (commits `6a27805`…`128e8f2` y el de documentación). Ver [PROJECT_MEMORY.md](PROJECT_MEMORY.md#vigencia).

## Contenido

- [Visión general](#visión-general)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Módulos y responsabilidades](#módulos-y-responsabilidades)
- [Flujos principales](#flujos-principales)
- [Estado y comunicación entre secciones](#estado-y-comunicación-entre-secciones)
- [Animación y 3D](#animación-y-3d)
- [Rendimiento](#rendimiento)

## Visión general

Aplicación React de una sola página **sin router**: todas las secciones se renderizan una debajo de otra dentro de `<main>` y se navega por anclas (`#proyectos`, `#skills`…). El HTML se **prerenderiza en el build** (`renderToString`) y el cliente **hidrata**. No hay backend propio: el único servicio externo en tiempo de ejecución es EmailJS (más el script de reCAPTCHA) para el formulario de contacto.

```mermaid
flowchart TD
  subgraph Build
    M[scripts/media-manifest.mjs] -->|public/media/*.webp| J[src/data/media.json]
    V[vite build] --> D[dist/]
    S[vite build --ssr entry-server.jsx] --> SSR[.ssr/]
    SSR --> P[scripts/prerender.mjs]
    P -->|HTML + JSON-LD + robots + sitemap| D
  end
  D --> FH[Firebase Hosting]
  FH --> B[Navegador: main.jsx hidrata App]
```

## Stack tecnológico

Versiones = instaladas en `node_modules` al 2026-12-08 (rangos en `package.json`).

| Tecnología | Versión | Propósito | Dónde |
|---|---|---|---|
| React / React DOM | 19.3.1 | UI, `hydrateRoot` en cliente, `renderToString` en prerender | todo `src/` |
| Vite | 8.4.1 | Dev server, build cliente y SSR, `import.meta.glob` para proyectos | `vite.config.js` |
| `@vitejs/plugin-react` | ^6.3.1 | JSX / Fast Refresh | `vite.config.js` |
| CSS Modules | (Vite) | Estilos por componente (`*.module.css`) | junto a cada componente |
| GSAP | 3.15.1 | Animaciones, timelines, `quickTo`, ticker compartido | `src/lib/motion.js` y secciones |
| ScrollTrigger | (GSAP) | Revelados y entradas al hacer scroll | `lib/motion.js`, secciones |
| `@gsap/react` | 2.1.2 | Hook `useGSAP` (scope + limpieza automática) | secciones |
| Lenis | 1.3.30 | Scroll suave, sincronizado con el ticker de GSAP | `lib/motion.js` |
| three.js | 0.187.0 | Busto 3D (GLTF + meshopt) y planeta procedural (shader) | `components/about/bustScene.js`, `components/projects/planetScene.js` — siempre con `import()` diferido |
| `@emailjs/browser` | 4.4.1 | Envío del formulario | `components/sections/Contact.jsx` |
| reCAPTCHA v2 | (script de Google) | Casilla anti‑bots, cargada al acercarse al formulario | `lib/recaptcha.js` |
| Fuentes `@fontsource*` | ^5.3.0 | Space Grotesk, Geist, Inter, Space Mono autoalojadas (subconjunto latino) | `src/styles/fonts.css` |
| sharp | 0.35.6 (dev) | Lee dimensiones de las WebP para `media.json` | `scripts/media-manifest.mjs` |
| ESLint | 9.39.4 (dev) | Flat config con `react-hooks` y `react-refresh` | `eslint.config.js` |
| `node:test` | Node integrado | Tests de geometría pura | `*.test.js` |

No se usan: TypeScript, router, Redux/Zustand, Tailwind, framer-motion, React Three Fiber, Firebase SDK (se quitaron en la V3; ver [DECISIONS.md](DECISIONS.md)).

## Estructura del repositorio

```
cvValen/
  CLAUDE.md, docs/            memoria para agentes (este directorio)
  index.html                  plantilla: metas SEO/OG, <!--app-head-->, <!--app-html-->
  vite.config.js              define VITE_BUILD_YEAR; chunkSizeWarningLimit 700
  eslint.config.js            ignora dist, .ssr, public, .agents, .claude
  firebase.json / .firebaserc hosting de dist/, cabeceras de seguridad y CSP, caché
  .env.example                variables VITE_* necesarias (sin valores)
  scripts/
    media-manifest.mjs        public/media → src/data/media.json
    prerender.mjs             inserta el HTML de React, JSON-LD, robots.txt y sitemap.xml
  public/
    media/projects/<slug>/    capturas <nombre>-<ancho>.webp
    media/statue/             imagen fija del busto (respaldo sin WebGL)
    models/busto.glb          busto "Marble Bust 01" (Poly Haven, CC0)
    favicons, og.png, site.webmanifest, 404.html
  src/
    main.jsx                  hydrateRoot si hay HTML prerenderizado, si no createRoot
    entry-server.jsx          render() y personJsonLd() para el prerender
    App.jsx                   Shell: providers, secciones, CaseStudy, CommandPalette, Ctrl/⌘K
    context/LanguageContext.jsx
    data/                     contenido (ver abajo)
    lib/                      motion.js, showProject.js, recaptcha.js
    hooks/                    useDialog, useMediaQuery(+useReducedMotion), useScrollSpy,
                              useSoundEffects (SoundProvider), useViewportFit
    styles/                   tokens.css, globals.css, fonts.css
    components/
      layout/                 Navbar, Footer
      sections/               Hero, About, Projects, Experience, Skills, Contact
      about/                  Statue.jsx, bustScene.js (three), orbit.js (proyección compartida)
      projects/               Cover, CaseStudy, DeviceMockup, device.js (+test), helix.js (+test), planetScene.js (three)
      skills/                 constellation.js (+test)
      command/                CommandPalette (carga diferida)
      ui/                     Button, Icon, Picture, Reveal, BackgroundCanvas, SpotlightCard (+spotlight.js)
```

Carpetas locales ignoradas por Git (existen solo en la máquina del autor): `auditoria/` (auditoría del 2026-12-05 sobre la v2), `redisenio/` (notas de la implementación V3), `.agents/` y `.claude/` (skills instaladas), y en el directorio padre `../Diseño/` y `../Proyectos/` (maqueta y documentación fuente de los proyectos).

## Módulos y responsabilidades

### Datos (`src/data/`)

| Archivo | Responsabilidad | Lo usan |
|---|---|---|
| `portfolioData.js` | Todo el texto del sitio en objetos `{ es, en }`: `personal`, `nav`, `hero`, `about` (incluye `orbit`, las 6 ideas de la estatua), `projectsSection`, `kinds`, `experience`, `tiers`, `skills` (`branches` → `items` con `name`, `tier`, `icon`, descripciones), `contact`, `footer`, `ui` | todas las secciones |
| `projects/<slug>.js` | Un proyecto por archivo (ver esquema abajo) | Projects, CaseStudy, Skills, Experience, Statue, CommandPalette |
| `projects/index.js` | `import.meta.glob` eager → `projects` ordenados por `order`; `getProject(slug)`; `projectsUsing(skillName)` (cruce por `stack`) | ídem |
| `media.json` | **Generado** (no editar a mano): anchos y dimensiones de cada imagen | `media.js` |
| `media.js` | `media(id)` → `{ src, srcSet, width, height, portrait }` | `ui/Picture.jsx` |
| `t.js` | `t(value, lang)`: resuelve `{ es, en }` (cae a `es`), deja pasar invariantes | `LanguageContext` |

**Esquema de un proyecto** (claves reales de los 4 archivos): `slug`, `order`, `year`, `locked?`, `kind` (`research` / `team` / `personal`, etiquetas en `kinds`), `title`, `theme { accent, glow }`, `card { badge, detailLabel, detail, stack }`, `tagline`, `summary`, `context`, `status`, `role`, `team`, `stack` (nombres idénticos a los de skills para el cruce), `stackNote?`, `problem`, `goal`, `features`, `decisions`, `architecture`, `cover { layout, media[] }`, `gallery[] { id, label, device, items[] { media, alt, caption, device? } }` (`device`: `phone` / `tablet` / `laptop` / `desktop` / `frame`; `browser` = `laptop`; el de la captura gana al del grupo y, sin ninguno, se deduce de la proporción), `links { repo, demo }`. Los textos son `{ es, en }`; los ids de `media` apuntan a `public/media/<id>-<ancho>.webp`.

### Infraestructura (`src/lib/`, `src/hooks/`, `src/context/`)

| Módulo | Qué hace |
|---|---|
| `lib/motion.js` | Registra GSAP + ScrollTrigger + `useGSAP`; defaults `power3.out`/0.8 s. `startSmoothScroll()` (Lenis, no arranca con movimiento reducido), `lockScroll()`, `scrollToId(id)` (deja el contenido de la sección 28 px bajo la isla del header), `scrollByOffset(delta)`, `revealOnScroll(scope)` (anima `[data-reveal]` solo debajo del pliegue inicial), `prefersReducedMotion()` |
| `lib/showProject.js` | Evento `vch:show-project` + scroll a `#proyectos`: para "mostrar" un proyecto bloqueado en el carrusel |
| `lib/recaptcha.js` | Carga única del script de reCAPTCHA; `RECAPTCHA_SITE_KEY` desde `VITE_RECAPTCHA_SITE_KEY` |
| `context/LanguageContext.jsx` | `language`, `setLanguage`, `toggleLanguage`, `t`. Prerender en `es`; el idioma guardado (`localStorage: vch-portfolio-lang`) se aplica después de hidratar. Actualiza `<html lang>` |
| `hooks/useSoundEffects.jsx` | `SoundProvider`: clic con Web Audio (sin archivos), silencio persistido (`vch-portfolio-muted`) |
| `hooks/useDialog.js` | `<dialog>` modal nativo + bloqueo de scroll (también Lenis) + retorno del foco |
| `hooks/useMediaQuery.js` | `useSyncExternalStore`; `useReducedMotion()` |
| `hooks/useScrollSpy.js` | Sección activa en la franja central (Navbar) |
| `hooks/useViewportFit.js` | Escribe `--fit-h` (alto disponible bajo la cabecera de la sección) y `--sticky-top` (borde inferior real de la isla del header + 24 px) en un elemento. Usado por Projects y Skills |

### Secciones (`src/components/sections/`)

Todas reciben datos de `portfolioData.js`/`projects` y textos vía `useLanguage()`. Las que enlazan a proyectos reciben `onOpenProject` desde `App`. Detalle funcional de cada una en [PROJECT_MEMORY.md](PROJECT_MEMORY.md#funcionalidades-por-sección).

| Componente | Dependencias destacadas |
|---|---|
| `Hero.jsx` | Animación de entrada en CSS (corre desde el primer pintado del HTML prerenderizado) |
| `About.jsx` → `about/Statue.jsx` | `bustScene.js` (three, diferido), `orbit.js` (proyección propia = cámara three), GSAP |
| `Projects.jsx` | `projects/helix.js`, `projects/planetScene.js` (diferido), `projects/Cover.jsx`, `useViewportFit`, `SHOW_PROJECT_EVENT`, GSAP ticker |
| `Experience.jsx` | `SpotlightCard`, ScrollTrigger (línea que se llena), `onOpenProject` |
| `Skills.jsx` | `skills/constellation.js`, `projectsUsing`, `useViewportFit`, `scrollByOffset`, `onOpenProject` |
| `Contact.jsx` | EmailJS, `lib/recaptcha.js`, `SpotlightCard`, honeypot, enfriamiento entre envíos en `localStorage` |

### Otros componentes

- `projects/CaseStudy.jsx`: diálogo (`useDialog`) con la ficha del caso de estudio: un único scroll entre cabecera y barra inferior fijas, visor de capturas, bloques 01–03, detalle plegable y anterior/siguiente (solo entre no bloqueados). Lo controla `App` con `caseSlug`.
- `projects/DeviceMockup.jsx` + `device.js` (+test): dispositivo CSS 3D de cada captura y la regla que lo elige.
- `projects/Cover.jsx`: composición de capturas reales (`layout`: dos teléfonos o navegador + teléfono), variante `compact` para la placa del carrusel; inclinación con el cursor si hay puntero fino.
- `command/CommandPalette.jsx`: Ctrl/⌘ K; grupos secciones, proyectos (bloqueados con candado) y acciones (idioma, sonido, copiar email, GitHub, LinkedIn). Se monta solo abierto (lazy).
- `layout/Navbar.jsx`: isla flotante, píldora que sigue al cursor, scroll‑spy, ES|EN, sonido, ⌘K, "Hablemos", menú móvil.
- `ui/BackgroundCanvas.jsx`: red generativa 2D de fondo (canvas), líneas hacia el cursor con puntero fino, respeta movimiento reducido.
- `ui/SpotlightCard.jsx`: adaptado de React Bits (licencia MIT + Commons Clause, ver cabecera del archivo).

## Flujos principales

### Inicialización

```mermaid
sequenceDiagram
  participant HTML as HTML prerenderizado (es)
  participant Main as main.jsx
  participant App as App/Shell
  participant Motion as lib/motion
  HTML->>Main: #root ya tiene hijos
  Main->>App: hydrateRoot(<StrictMode><App/>)
  App->>App: LanguageProvider aplica idioma guardado (efecto)
  App->>Motion: startSmoothScroll() (si no hay movimiento reducido)
  App->>Motion: revealOnScroll(main)
  App->>Motion: ScrollTrigger.refresh() en load, fonts.ready y cambio de idioma
  Note over App: Secciones montan; three.js se importa recién al acercarse (IntersectionObserver)
```

En desarrollo (`npm run dev`) `#root` llega vacío y se usa `createRoot`.

### Abrir un proyecto (contrato `onOpenProject`)

```mermaid
flowchart LR
  A[Projects: botón Explorar] --> O
  B[Experience: Ver proyecto] --> O
  C[Skills: fila de proyecto] --> O
  D[Statue: enlace de una idea] --> O
  E[CommandPalette] --> O
  F[CaseStudy: siguiente] --> O
  O{"App.openProject(slug)"} -->|locked| L["showProjectInCarousel(slug): evento vch:show-project + scroll a #proyectos"]
  O -->|publicado| CS["setCaseSlug(slug) → CaseStudy (dialog)"]
  L --> P[Projects escucha el evento y navega hasta ese proyecto]
```

Cualquier componente nuevo que enlace a un proyecto debe usar `onOpenProject(slug)`, no abrir el diálogo por su cuenta.

### Internacionalización

Contenido: objetos `{ es, en }` en `src/data`. Resolución: `const { t } = useLanguage(); t(valor)`. Interpolaciones simples con `.replace('{n}', …)` en el componente. Cambio de idioma: Navbar, CommandPalette; se persiste en `localStorage` y dispara `ScrollTrigger.refresh()`.

### Navegación por anclas

`scrollToId(id)` (Navbar, CommandPalette, Statue) calcula el destino con la altura real de la isla del header + 28 px, usa Lenis si está activo y enfoca el `h2` de la sección. `useViewportFit` usa la misma medida para que Projects entre en una pantalla y para el `top` del panel fijo de Skills.

## Estado y comunicación entre secciones

- Estado global: solo idioma y sonido (contextos). El estado de UI vive en cada sección.
- `App` mantiene `caseSlug` (diálogo abierto) y `paletteOpen`.
- Comunicación hacia el carrusel: evento de `window` `vch:show-project` (`lib/showProject.js`).
- Estado de animación de alta frecuencia (carrusel, estatua) en `useRef` mutables, **fuera de React**, actualizado por el ticker de GSAP; React solo re-renderiza en cambios discretos (proyecto mostrado, geometría).

## Animación y 3D

- **Un solo reloj**: Lenis y las animaciones por cuadro (planeta, autoplay del carrusel, estatua) cuelgan de `gsap.ticker`.
- **Revelados genéricos**: `<Reveal>` agrega `data-reveal`; `revealOnScroll` anima lo que está debajo del pliegue al cargar (lo visible en el HTML prerenderizado nunca se oculta).
- **Entradas por sección**: `useGSAP` con `scope` y `ScrollTrigger` (`once`), saltadas con movimiento reducido.
- **three.js**: dos escenas en three puro (sin R3F), cada una en su chunk con `import()` cuando la sección se acerca (`IntersectionObserver`: `rootMargin` 200 px en Statue, 300 px en Projects), con respaldo sin WebGL o con `saveData` (imagen fija del busto, planeta dibujado con CSS). `dispose()` al desmontar.
- **Proyección compartida**: `about/orbit.js` replica la cámara de three para ubicar etiquetas DOM sobre el busto con o sin WebGL. `projects/helix.js` calcula la hélice del carrusel en 2D/CSS; es puro y testeable en Node.

## Rendimiento

Medidas aplicadas (código): prerender + hidratación; three.js y CommandPalette en chunks diferidos; imágenes WebP con `srcset`, `width`/`height` del manifiesto (CLS 0) y `loading="lazy"` salvo prioridad; precarga de las dos fuentes del primer pantallazo (`prerender.mjs`); reCAPTCHA cargado al acercarse al formulario; el planeta se redibuja a ~20 fps y no durante las transiciones; animaciones solo de `transform`/`opacity`; trabajo por cuadro pausado fuera de pantalla (`IntersectionObserver`). Resultados de Lighthouse: ver [KNOWN_ISSUES.md](KNOWN_ISSUES.md#sin-verificar) (la última medición documentada es anterior a los cambios actuales).
