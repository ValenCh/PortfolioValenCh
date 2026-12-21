# Problemas conocidos

Revisado el 2026-12-08. Antes de "arreglar" algo en Proyectos o Skills, revisar la sección [Resueltos](#resueltos): varias soluciones parecen detalles menores, pero evitan regresiones ya vistas.

## Contenido

- [Abiertos](#abiertos)
- [Sin verificar](#sin-verificar)
- [Resueltos](#resueltos)

## Abiertos

| # | Problema | Detalle | Archivos | Estado |
|---|---|---|---|---|
| A2 | **V3 no publicada** | Producción = `origin/main` `22df12f` (v2). `cvV3` está 19 commits por delante y sin push (2026-12-10). Solo el autor hace push | Git | Pendiente del autor |
| A3 | **Upstream de `cvV3` = `origin/main`** | `git pull` en `cvV3` trae `main`; `git status` compara contra `main`. `git push` a secas lo rechaza Git (`push.default` simple), pero un push mal dirigido podría publicar en `main` | `.git/config` | Decisión del autor |
| A5 | **Variables `VITE_FIREBASE_*` sin uso en `.env` local** | Heredadas de la v2. El código no las lee y `.env.example` no las incluye | `.env` (local) | Limpieza opcional del autor |
| A6 | **Contenido personal pendiente** | `personal.cv: null` (no aparece el botón de CV); `links.repo: null` en Automotores; Qubitor tiene una sola imagen. Marcados con `// PENDIENTE:`. Los roles de OmniNode y de la remisería ya están completos (2026-12-08); el agente de trading tiene imágenes desde el 2026-12-10 | `src/data/portfolioData.js`, `src/data/projects/*.js` | Bloqueado: falta información real del autor |
| A7 | **Configuración de EmailJS** | Orígenes permitidos, límite de envíos y verificación de reCAPTCHA en la plantilla. Se hace en el panel, no desde el código | panel de EmailJS | Pendiente del autor; no verificable desde el repo |
| A8 | **Skills: al pasar el final de la sección la ficha se va con ella** | Es el comportamiento normal de `sticky`. Si se elige una tecnología en ese tramo, la página se corre unos px para mostrar el encabezado de la ficha (`revealDetail`) | `Skills.jsx`, `Skills.module.css` | Aceptado; vigilar si el autor lo percibe como "movimiento" |
| A9 | **`tslib` extraneous** | Aparece en `npm ls`; inofensivo | `node_modules` | Menor |
| A10 | **Avisos LF→CRLF** | `core.autocrlf=true` en Windows; Git avisa en varios archivos | — | Cosmético |
| A12 | **El enlace al repositorio de Qubitor muestra el usuario de una compañera** | El repo está en `github.com/ValentinaPertile/qubitor`. El autor pidió enlazarlo y también que no aparezcan nombres de compañeros: el botón dice "Repositorio", pero la URL (al pasar el cursor o en el HTML) incluye su usuario | `src/data/projects/qubitor.js` | Decisión del autor (mantener, quitar el enlace o usar un fork propio) |
| A11 | **Notas locales desactualizadas** | `redisenio/README.md` dice que SpotlightCard se usa en el panel de Skills (hoy solo en Contacto y Experiencia) y describe el carrusel y el árbol anteriores | `redisenio/` (no versionado) | Informativo: esta memoria manda sobre esas notas |

## Sin verificar

- **Dispositivos reales**: Safari iOS, Chrome Android y Firefox no se probaron en esta etapa. Las verificaciones fueron con Chrome headless (escritorio y móvil emulado).
- **Lectores de pantalla reales** (NVDA, VoiceOver): solo se revisaron roles, `aria-*` y teclado en el código y por CDP.
- **Lighthouse**: la última medición documentada (`redisenio/README.md`, sobre la V3 commiteada) dio en móvil 93/100/100/100 y en escritorio 100/100/100/100 (Rendimiento, Accesibilidad, Buenas prácticas y SEO). **No se volvió a medir** después del rediseño actual de Proyectos, Skills y Sobre mí, que suma el planeta three.js y más SVG.
- **CSP en producción** con el planeta (shader, `ShaderMaterial`): no debería necesitar nada nuevo, pero no se probó desplegado.
- **Sitio en línea**: no se consultó en esta auditoría.

## Resueltos

Para no reintroducirlos. Están en los commits `b425576` (Proyectos) y `1bc90b7` (Skills), salvo que se indique otra cosa.

### Repositorio

| Síntoma | Causa | Solución | Dónde |
|---|---|---|---|
| 20 archivos modificados y 5 nuevos sin confirmar | Trabajo de rediseño acumulado | Confirmado en 4 commits por sección (2026-12-08) | `6a27805`…`128e8f2` |
| `README.md` desactualizado y con un enlace a `redisenio/`, que no está en Git | Estructura de la V3 posterior al README | README reescrito con la estructura actual, `npm test` y un enlace a `docs/` | `README.md` |
| `.gitignore` con reglas duplicadas, `.Claude` en mayúscula (no funciona en sistemas que distinguen mayúsculas) y `.vscode/extensions.json` permitido | Reglas acumuladas | `.gitignore` reordenado: solo se versiona lo de la página y su documentación | `.gitignore` |

### Proyectos

| Síntoma | Causa | Solución | Dónde |
|---|---|---|---|
| Portadas de imagen única (Qubitor, agente) chicas y con franjas vacías en la placa del carrusel (2026-12-10, `06fc689`) | El marco usaba `width: auto` con `height: 80%` y la imagen `object-fit: contain`: el ancho no se resolvía y quedaba letterbox | La placa compacta es `container-type: size`; `Cover.jsx` pasa la proporción real (`--r`) y el marco mide `min(86cqw, 80cqh × r)` con `aspect-ratio` | `Cover.jsx`, `Cover.module.css` |
| En móvil, la placa del proyecto aparecía fuera de lugar y debajo del planeta; avisos de GSAP | `transformPerspective` en los `defaults` del timeline se aplicaba también a los `<article>`. Un `transform` en el artículo lo convierte en bloque contenedor de la placa | `transformPerspective` solo en los tweens de la placa; `done()` limpia `transform` y `visibility` de los artículos | `Projects.jsx` (transición) |
| Con el detalle técnico abierto a 1280×800, el texto tapaba la navegación | Ficha alta y navegación en dos filas | Navegación en una fila (`count track pause prev next`), escenario más alto, título con `min(…vw, 5.6svh)` y, como último recurso, `.body` con `max-height` y scroll (`data-lenis-prevent`) | `Projects.module.css` |
| A 1917×905 (con zoom) había que bajar para ver las flechas y la imagen se cortaba | Alto del escenario fijo; el header real era más alto que `--header-h` | `useViewportFit` → `--fit-h`; `--orbit-h: clamp(480px, var(--fit-h), 700px)`; placa más arriba (`cy = h·0.3`, `plateBottom = h − max(48, h·0.13)`) | `useViewportFit.js`, `helix.js`, `Projects.module.css` |
| El formateo con Prettier por defecto cambió comillas en todo el archivo | El repo no tiene configuración de Prettier | Usar las opciones de [DEVELOPMENT.md](DEVELOPMENT.md#convenciones) o no formatear | — |

### Skills

| Síntoma | Causa | Solución | Dónde |
|---|---|---|---|
| Al bajar y elegir una tecnología, la ficha se cortaba abajo | Ficha más alta que la ventana disponible | Ficha `sticky` con `--sticky-top` medido; `--aside-top = min(stickyTop, innerHeight − alto − 16)`; `data-tall` si no entra; `revealDetail()` | `Skills.jsx`, `Skills.module.css` |
| El diseño "perdió el aire" | Se había comprimido el mapa para que entrara en una pantalla | **Revertido**. No volver a comprimir: el mapa usa su alto natural | — |
| La ficha no tenía recorrido fijo | El mapa medía casi lo mismo que la ficha | Alto del mapa calculado por el layout | `constellation.js` |
| Las líneas cruzaban nombres; se leía como una cadena | Distribución en zigzag | Constelaciones radiales con árbol de expansión mínima que penaliza cruces | `constellation.js` |
| Las constelaciones salían como columnas verticales | Celdas de 2 columnas angostas; después, la espiral áurea | Una columna por debajo de 1240 px; título al costado desde 600 px; grilla hexagonal | `constellation.js` |
| A 1534×726 (1920 con zoom de 125 %) la ficha de React, HTML/CSS y JavaScript saltaba entre fija y suelta, y su encabezado quedaba bajo el header | Ficha de 627–679 px con unos 602 px disponibles; además se soltaba antes del final del mapa | Ritmo compacto si el alto es ≤ 860 px (y otro más si es ≤ 700 px): máximo 555 px; `.layout { margin-bottom: −96px }` y `.mapCol { padding-bottom: 96px }` para extender el recorrido fijo | `Skills.module.css` |
