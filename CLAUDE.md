# CLAUDE.md — Portfolio de Valentino Chiappini (V3)

Punto de entrada para sesiones de Claude Code. Breve a propósito: el detalle está en [`docs/`](docs/PROJECT_MEMORY.md).

## Qué es

Portfolio personal de una sola página, bilingüe (ES/EN), de un estudiante de Ingeniería en Sistemas (UTN FRLP) que busca su primer empleo como desarrollador. Estética "Dark Editorial Minimalism + Ambient Generative Design": carbón cálido, acento ámbar, tipografía editorial, 3D sobrio (busto de mármol, planeta procedural) y movimiento con GSAP. Se prerenderiza a HTML estático y se publica en Firebase Hosting.

## Stack (resumen)

React 19 · Vite 8 · JavaScript/JSX (sin TypeScript) · CSS Modules + tokens CSS · GSAP 3 (+ ScrollTrigger, `@gsap/react`) · Lenis · three.js (solo en chunks diferidos) · EmailJS + reCAPTCHA v2 · tests con `node --test` · ESLint 9. Sin router, sin backend, sin gestor de estado externo.

## Mapa rápido

| Necesito… | Ir a |
|---|---|
| Textos ES/EN de todas las secciones | `src/data/portfolioData.js` |
| Datos de un proyecto | `src/data/projects/<slug>.js` (se descubren solos) |
| Sección X | `src/components/sections/X.jsx` + `X.module.css` |
| Geometría del carrusel de proyectos (hélice) | `src/components/projects/helix.js` (+ test) |
| Distribución de constelaciones de Skills | `src/components/skills/constellation.js` (+ test) |
| Scroll, Lenis, revelados, anclas | `src/lib/motion.js` |
| Tokens visuales | `src/styles/tokens.css` |

## Comandos

```bash
npm install        # ver docs/DEVELOPMENT.md (npm ci también existe)
npm run dev        # genera media.json y levanta Vite
npm run build      # media + cliente + SSR + prerender → dist/
npm run preview    # sirve dist/
npm run lint
npm test           # node --test (helix + constellation)
```

## Reglas críticas

1. **No hacer commits sin autorización explícita. Nunca hacer push**: lo hace solo el autor (pedido del 2026-12-10). Ojo: la rama `cvV3` tiene como upstream `origin/main` (producción). Con la configuración actual (`push.default` sin definir = `simple`), un `git push` a secas lo rechaza Git por la diferencia de nombres, pero `git pull` y `git status` comparan contra `main`. El destino de cada push lo decide el autor.
2. **No inventar datos**: proyectos, imágenes, tecnologías, roles, métricas, estados ni descripciones. Lo desconocido queda `null` con un comentario `// PENDIENTE:`.
3. **No agregar dependencias** sin una justificación técnica real. **No eliminar tests** para que pase el build.
4. Todo texto visible va en `{ es, en }` y se resuelve con `t()` de `useLanguage()`.
5. Respetar `prefers-reduced-motion`, el teclado, los lectores de pantalla y el responsive (360 px → 1920 px).
6. Animaciones GSAP dentro de `useGSAP({ scope })` o con limpieza explícita. Nada de `window`/`document` durante el render: el HTML se prerenderiza.
7. Reutilizar lo existente (`Picture`, `Reveal`, `Icon`, `useDialog`, `useViewportFit`, `scrollToId`, `scrollByOffset`) antes de crear algo nuevo.
8. Después de cambiar código: `npm run lint`, `npm test` y `npm run build`. Para cambios visuales, verificarlos en el navegador en varios anchos. **No afirmar que algo funciona sin verificarlo.**
9. Los datos sensibles van en `.env` (ignorado por Git). Nunca copiar sus valores a código, documentación ni mensajes.

## Protocolo de sesión

**Al iniciar:** leer este archivo → [`docs/PROJECT_MEMORY.md`](docs/PROJECT_MEMORY.md) (estado actual) → la documentación del módulo a tocar → `git status` y `git log -5` → contrastar con el código real.

**Antes de modificar:** entender dependencias y contratos (por ejemplo `onOpenProject`, `SHOW_PROJECT_EVENT`, el esquema de `src/data/projects`), prever efectos en otras secciones y definir cómo se va a validar.

**Después de modificar:** correr las validaciones; registrar decisiones nuevas en `docs/DECISIONS.md`, problemas en `docs/KNOWN_ISSUES.md` y avances en `docs/ROADMAP.md`; actualizar la fecha de `PROJECT_MEMORY.md` si cambió algo importante.

**Si la memoria contradice al código:** el código manda. Investigar y corregir la memoria; no "arreglar" el código para que coincida con la documentación.

## Documentación

| Archivo | Contenido |
|---|---|
| [`docs/PROJECT_MEMORY.md`](docs/PROJECT_MEMORY.md) | Identidad, propósito, funcionalidades por sección, identidad visual, estado actual |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Stack con versiones, estructura, módulos, flujos (con diagramas) |
| [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) | Requisitos, comandos, configuración, convenciones, cómo verificar |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Decisiones técnicas y de diseño, con contexto y motivo |
| [`docs/KNOWN_ISSUES.md`](docs/KNOWN_ISSUES.md) | Problemas resueltos (para no reintroducirlos) y pendientes |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Estado de tareas: hecho, por validar, pendiente, bloqueado |
| `README.md` | Uso básico y cómo agregar un proyecto (para personas) |
