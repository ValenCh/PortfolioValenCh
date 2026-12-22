# Desarrollo

> Revisado el 2026-12-08. Los comandos están contrastados con `package.json`. Los marcados "ejecutado" se corrieron al escribir esta memoria.

## Requisitos

| | |
|---|---|
| Node.js | Vite 8.4 exige `^20.19.0 \|\| >=22.12.0` (`engines` de `vite`); sharp exige `>=20.9.0`. Probado con **Node 22.16.0**. `package.json` no declara `engines` |
| npm | 11.6.2 en la máquina del autor; hay `package-lock.json` |
| Firebase CLI | Solo para publicar (`firebase deploy`). Está instalado globalmente en la máquina del autor; no es dependencia del proyecto |
| Navegador | Cualquiera moderno. three.js tiene respaldo sin WebGL |

## Instalación

```bash
npm install          # o npm ci (respeta el lockfile)
cp .env.example .env # completar valores (ver Configuración)
```

`npm ls --depth=0` (2026-12-08) muestra `tslib` como *extraneous*: es inofensivo y `npm ci` lo resuelve. `npm ci` no se ejecutó en esta auditoría para no reinstalar `node_modules`.

## Comandos

| Comando | Qué hace | Estado |
|---|---|---|
| `npm run dev` | `predev` → `npm run media`, luego Vite (monta con `createRoot`, sin prerender) | definido |
| `npm run media` | `scripts/media-manifest.mjs`: recorre `public/media`, escribe `src/data/media.json` | se ejecuta dentro de `build` |
| `npm run build` | `media` → `vite build` → `vite build --ssr src/entry-server.jsx --outDir .ssr` → `node scripts/prerender.mjs` (inserta HTML, precarga de fuentes, JSON-LD; escribe `robots.txt` y `sitemap.xml`; borra `.ssr/`) | ejecutado: correcto |
| `npm run preview` | Sirve `dist/` (sin compresión, a diferencia de Firebase) | ejecutado |
| `npm run lint` | `eslint .` | ejecutado: 0 errores |
| `npm test` | `node --test`: descubre `**/*.test.js` (hoy `projects/helix.test.js`, 9 tests; `projects/device.test.js`, 4 tests; `skills/constellation.test.js`, 5 tests) | ejecutado: 18/18 (2026-12-10) |
| `firebase deploy --only hosting` | Publica `dist/` en Firebase Hosting (`.firebaserc` → `portfoliovalench`). Desde el 2026-12-21 lo hace GitHub Actions en cada push a `main` (`.github/workflows/firebase-hosting-merge.yml`) y cada PR tiene vista previa (`firebase-hosting-pull-request.yml`); a mano sigue funcionando | ejecutado: V3 publicada el 2026-12-21 |

## Configuración

### Variables de entorno (`.env`, ignorado por Git)

| Variable | Uso | ¿Requerida? |
|---|---|---|
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | `Contact.jsx` → `emailjs.sendForm` (`@emailjs/browser` se importa recién al enviar) | Para que el formulario envíe |
| `VITE_RECAPTCHA_SITE_KEY` | `lib/recaptcha.js`. Es la clave pública del sitio | Opcional: sin ella el formulario funciona sin casilla |
| `VITE_BUILD_YEAR` | La define `vite.config.js` (año del build). No va en `.env` | — |

- Todas las `VITE_*` terminan en el JavaScript público: no poner secretos ahí. La **clave secreta** de reCAPTCHA se configura solo en el panel de EmailJS (plantilla → "Enable reCAPTCHA V2 verification").
- El `.env` local también tiene 7 variables `VITE_FIREBASE_*` heredadas de la v2. El código actual no las usa. No copiar sus valores a ningún lado.

### Archivos de configuración

| Archivo | Relevante |
|---|---|
| `vite.config.js` | Plugin React, `VITE_BUILD_YEAR`, sin sourcemaps, `chunkSizeWarningLimit: 700` (por el chunk de three) |
| `eslint.config.js` | `no-unused-vars` ignora nombres en mayúscula (`as: Tag`); `react-refresh/only-export-components` permite `useLanguage` y `useSoundEffects` |
| `firebase.json` | `public: dist`, `cleanUrls`. Cabeceras: nosniff, `X-Frame-Options DENY`, Referrer y Permissions Policy, COOP y **CSP** (permite solo `self`, EmailJS y reCAPTCHA; incluye `wasm-unsafe-eval`, presumiblemente por el decodificador meshopt en WebAssembly: inferencia, el motivo no está documentado). `no-cache` para HTML; `immutable` para `/assets/**`; 7 días para `/media` y `/models` |
| `index.html` | Metas SEO, OG y Twitter, canonical, favicons y manifiesto. Marcadores `<!--app-head-->` y `<!--app-html-->` que reemplaza `prerender.mjs` |

**Si se agrega un servicio externo** (script, fuente, API), hay que sumarlo a la CSP de `firebase.json` o fallará en producción. Con `vite preview` no falla porque preview no aplica la CSP.

### Prerender e hidratación

- El HTML se genera con `renderToString` en idioma `es`, sonido activo y geometrías por defecto (`DEFAULT_GEO` en Projects, `DEFAULT_W` en Skills). El cliente debe producir el **mismo primer render**: las preferencias (idioma, sonido) y las medidas reales se aplican en efectos.
- Prohibido en el render: `window`, `document`, `localStorage`, `matchMedia`. `useMediaQuery` devuelve `serverValue` en el servidor.
- `scripts/prerender.mjs` importa `.ssr/entry-server.js`; `render()` y `personJsonLd()` viven en `src/entry-server.jsx`.

## Agregar contenido

- **Proyecto nuevo**: capturas en `public/media/projects/<slug>/<nombre>-<ancho>.webp` (por ejemplo 360/540/780 para móvil y 640/1024/1440 para escritorio) → `src/data/projects/<slug>.js` copiando el esquema de un archivo existente ([ARCHITECTURE.md](ARCHITECTURE.md#datos-srcdata)) → `npm run build`. Aparece solo en el carrusel, el buscador, Skills (por `stack`) y CaseStudy. Para mostrarlo con candado: `locked: true`.
- **Tecnología nueva**: un ítem en `skills.branches[].items` de `portfolioData.js` (`name`, `tier`, `icon`, textos). El `name` debe coincidir exactamente con el usado en el `stack` de los proyectos. El ícono tiene que existir en `ui/Icon.jsx`. La constelación se recalcula sola.
- **Categoría nueva**: una rama más en `skills.branches`. Los puentes entre categorías se definen en `BRIDGES` (`Skills.jsx`).

## Convenciones

- **Componentes**: función por defecto en `PascalCase.jsx` con `PascalCase.module.css` al lado. Lógica pura (geometría) en `camelCase.js` sin dependencias de DOM, con su `*.test.js` al lado (`node:test` + `node:assert/strict`).
- **Estilos**: CSS Modules; variables globales de `tokens.css`; clases globales en `globals.css` (`section`, `section-tag`, `section-title`, `visually-hidden`, `skip-link`). Valores medidos en JS se pasan como variables CSS (`--fit-h`, `--sticky-top`, `--map-h`, `--cx`…), no como estilos sueltos.
- **Comentarios y textos**: en español rioplatense (voseo en la interfaz: "Elegí", "usá"). Los comentarios explican el porqué.
- **Datos**: nunca hardcodear texto visible en componentes; va en `src/data` como `{ es, en }`. Usar ` ` donde un salto de línea quedaría mal.
- **Estado**: local por sección. Para estado por cuadro, `useRef` mutable + `gsap.ticker`, no `setState`.
- **Animación**: `useGSAP({ scope, dependencies })` o `contextSafe`. Retornar si `prefersReducedMotion()`. Limpiar `quickTo`, tickers, observers y escenas three en el cleanup.
- **Accesibilidad**: controles reales (`button`, `a`), `aria-label` traducidos, patrón de pestañas con flechas, `aria-live` para cambios, foco visible, `<dialog>` nativo con `useDialog`, saltar al contenido.
- **Scroll**: usar `scrollToId` y `scrollByOffset` (manejan Lenis). Las zonas con scroll interno llevan `data-lenis-prevent`.
- **Formato**: no hay configuración de Prettier en el repo. El estilo existente usa comillas simples, punto y coma, coma final y líneas largas. Si se formatea con Prettier: `npx prettier --single-quote --print-width 200 --trailing-comma all`.

## Verificación visual

No hay tests de UI en el repo. En las iteraciones de diseño se usó Chrome headless por CDP contra `npm run build && npx vite preview --port 4317 --strictPort`. Los scripts eran temporales y no se versionaron. Si hace falta repetirlo:

- Tamaños de referencia: 1917×905, 1534×726 (1920 con zoom de 125 %), 1440×900, 1366×768, 1280×800, 1280×650, 900×1000, 768×1024, 390×844 y 360×800.
- Conviene medir con `getBoundingClientRect` (superposiciones, desborde horizontal `scrollWidth - innerWidth`, posición de elementos fijos respecto de `header > div`), además de mirar capturas.
- Probar con `prefers-reduced-motion: reduce`, sin WebGL (`--disable-webgl`) y en EN.
- El header fijo mide distinto según el ancho y el zoom. Nunca suponer `--header-h`: medir la isla (`header > div`).
