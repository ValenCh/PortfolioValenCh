# Memoria técnica del proyecto

## Vigencia

| | |
|---|---|
| Fecha de esta documentación | 2026-12-10 |
| Rama inspeccionada | `cvV3` (upstream configurado: `origin/main`) |
| Commits del rediseño | `6a27805` Sobre mí · `b425576` Proyectos · `1bc90b7` Skills · `128e8f2` responsive de Contacto/Experiencia; después, el commit de README, `.gitignore` y esta memoria (2026-12-08). Base anterior: `8a88b94` (2026-12-06). Contenido y proyectos (2026-12-10): `3529e44` perfil · `06fc689` proyectos (Qubitor, agente, mockups, portadas) · `65d04fc` docs |
| Estado del árbol | Todo confirmado en `cvV3` (árbol limpio al 2026-12-10, salvo esta actualización de la memoria). Stash conservado: `v3-cianotipo (propuesta descartada)` |
| Producción | `origin/main` está en `22df12f` (v2). La V3 **no está publicada**: `cvV3` va 19 commits por delante de `origin/main` (2026-12-10) y no se hizo push: **el push lo hace solo el autor**, Claude nunca (según `git branch -vv`). El sitio en línea no se revisó en esta auditoría |
| Validaciones al documentar | `npm run lint` sin errores · `npm test` 18/18 · `npm run build` correcto (2026-12-10, en cada commit por separado) |

Las fechas de implementación de cada cambio están en el historial de Git (lo confirmado) o en [ROADMAP.md](ROADMAP.md) (lo pendiente de confirmar).

## Contenido

1. [Identidad y propósito](#identidad-y-propósito)
2. [Funcionalidades por sección](#funcionalidades-por-sección)
3. [Identidad visual](#identidad-visual)
4. [Estado actual (resumen)](#estado-actual-resumen)
5. [Dónde seguir leyendo](#dónde-seguir-leyendo)

## Identidad y propósito

**Confirmado** (por `index.html`, `src/data/portfolioData.js`, `README.md` y `entry-server.jsx`):

- Portfolio personal de **Valentino Chiappini**, estudiante de Ingeniería en Sistemas de Información (UTN FRLP, La Plata, Argentina). Título visible: "Estudiante de Ingeniería en Sistemas"; posicionamiento: IA aplicada (integra modelos de lenguaje y desarrolla con asistencia de IA, revisando y probando el resultado). URL configurada: `https://portfoliovalench.web.app` (Firebase Hosting, proyecto `portfoliovalench`).
- Sitio de una sola página, bilingüe ES/EN (prerender en español), con secciones: Hero, Sobre mí, Proyectos, Experiencia, Skills y Contacto, más un caso de estudio por proyecto (diálogo) y una paleta de comandos (Ctrl/⌘ K).
- Muestra 6 proyectos reales, en este orden (`order`): App de remisería (cliente real, equipo de 5, bloqueado), OmniNode (personal, prototipo Android en pausa, bloqueado), Qubitor (equipo de 5, publicado, con demo y repositorio), Agente de trading simulado (individual, con ilustración y captura de terminal), Este portfolio y Automotores.
- Contacto directo con formulario (EmailJS + reCAPTCHA v2), email, GitHub y LinkedIn. `personal.available: true`; el hero dice "Busco pasantía, trainee o junior · part-time · remoto o La Plata".
- Sistema visual "Dark Editorial Minimalism + Ambient Generative Design" (`src/styles/tokens.css`, que cita el documento de diseño en `../Diseño/`).

**Confirmado por el autor en la entrevista de perfil del 2026-12-08** (`docs/PROFILE_INTERVIEW_NOTES.md`, `docs/PROFILE_PROPOSAL.md`): busca una pasantía, un puesto trainee o junior **part-time**, remoto o en La Plata. Intereses por orden: IA aplicada, frontend, infraestructura y ciberseguridad; el backend es su área más débil. Público: reclutadores técnicos y no técnicos. Reemplaza lo escrito en `auditoria/12-…` (primer empleo frontend/web).

**Restricciones de contenido pedidas por el autor**: no publicar su promedio ni nombres de compañeros; no mencionar el LINSI hasta que acepten el proyecto; no nombrar a la remisería cliente (solo "aplicación de remisería"); no presentar como propio el trabajo de grupo.

**Inferencia** (no documentada como objetivo explícito): el sitio funciona también como muestra técnica en sí mismo (3D, animación, rendimiento, accesibilidad); por eso "Este portfolio" figura como proyecto.

**Regla de contenido** (confirmada por el autor durante el desarrollo): no se inventan proyectos, roles, métricas, tecnologías ni estados. Lo desconocido queda `null` con `// PENDIENTE:` en el archivo de datos.

## Funcionalidades por sección

Estados: **V** = verificado en navegador headless en esta etapa · **I** = implementado, sin verificación reciente · **P** = pendiente. Las verificaciones "V" son de Chrome headless con CDP (escritorio y móvil emulado), no de dispositivos reales.

### Navbar y navegación — I

`src/components/layout/Navbar.jsx`. Isla flotante transparente que toma fondo al hacer scroll; píldora que sigue al enlace bajo el cursor; scroll‑spy (`useScrollSpy`); ES|EN; botón de sonido; ⌘K; CTA "Hablemos"; menú desplegable en móvil (cierra con Escape o tocando fuera). Las anclas usan `scrollToId` ([ARCHITECTURE.md](ARCHITECTURE.md#navegación-por-anclas)).

### Hero — I

`sections/Hero.jsx`. Nombre con degradé blanco→ámbar (Inter 800), chips de tecnologías e intereses, CTAs a proyectos y contacto. La entrada es **CSS** (no GSAP) para que corra desde el primer pintado del HTML prerenderizado.

### Sobre mí: estatua con ideas en órbita — V (rediseñada en `6a27805`)

`sections/About.jsx` → `about/Statue.jsx`, `about/bustScene.js`, `about/orbit.js`.
- Busto 3D (three.js, GLTF con meshopt; modelo CC0 de Poly Haven en `public/models/busto.glb`) con imagen fija de respaldo (`public/media/statue/`), cargado al acercarse.
- 6 ideas (`about.orbit` en `portfolioData.js`) en dos arcos alrededor de la cabeza, unidas por filamentos SVG; parallax leve con el cursor; el busto mira al cursor o a la idea activa y se puede girar arrastrando.
- Patrón de pestañas accesible (flechas, Inicio, Fin), panel de lectura con contador y enlace relacionado (a una sección con `scrollToId` o a un proyecto con `onOpenProject`).
- Las etiquetas se posicionan con `orbit.js`, una proyección idéntica a la cámara de three, para que coincidan con o sin WebGL.

### Proyectos: carrusel orbital en hélice — V (en evolución)

Archivos: `sections/Projects.jsx` (≈770 líneas), `Projects.module.css`, `projects/helix.js` (+ `helix.test.js`), `projects/planetScene.js`, `projects/Cover.jsx` + `Cover.module.css`, datos en `src/data/projects/`.

Qué hace:
- Un **planeta procedural** (shader de ruido, three.js diferido; respaldo CSS sin WebGL o con `saveData`) rodeado por una **hélice vertical de paneles**. Cada proyecto se repite (`copiesFor(n)` ≈ 16 paneles en escritorio; 12/8 en pantallas chicas) para que la espiral sea continua; solo una copia de cada proyecto es "real" (nítida e interactiva) dentro de la ventana frontal (`restRange`). El siguiente proyecto queda a la derecha.
- El proyecto activo se muestra en una **placa** al frente (`Cover compact`) y su ficha en una columna de texto: año y tipo (o equipo), título, badge, tagline, stack, estado (oculto si repite el badge), "Detalle técnico" desplegable y CTA. Publicado → "Explorar caso de estudio" (`onOpenProject`). Bloqueado (`locked: true`) → capturas desenfocadas con candado y "Próximamente".
- Navegación: botones anterior/siguiente, segmentos por proyecto (el activo se llena con el progreso del autoplay), pausa del autoplay, clic en un panel, teclado (← → Inicio Fin dentro del escenario), swipe horizontal en táctil (umbral 48 px, sin bloquear el scroll vertical). Las transiciones se encolan (solo el último pedido).
- **Autoplay** cada 7,5 s (`AUTOPLAY_MS`), apagado por defecto con movimiento reducido; se pausa si la sección no se ve, con hover, con foco visible dentro, con el detalle abierto, con la pestaña oculta o con un `<dialog>` abierto.
- Escucha `vch:show-project` para ir a un proyecto pedido desde otra sección.
- Geometría: `computeGeo(w, h, split, n)`; `split` = ventana ≥ 1080 px (`SPLIT_MIN`), texto en columna a la izquierda. Debajo de 1080 px, composición apilada con la navegación al pie (`NAV_SPACE`).
- En escritorio la cabecera y el escenario entran en una pantalla: `--orbit-h: clamp(480px, var(--fit-h), 700px)` con `--fit-h` de `useViewportFit`.
- Anuncios para lectores de pantalla (`aria-live` cortés solo sin autoplay), `aria-roledescription="carrusel"`, paneles no alcanzables con `aria-hidden` y `tabIndex=-1`.

Evolución (más detalle en [DECISIONS.md](DECISIONS.md#proyectos)): V3 commiteada = carrusel 3D con láminas laterales inclinadas → carrusel orbital 3D → espiral orbital continua → **segunda iteración actual** (hélice vertical con hueco frontal, placa integrada, controles propios, tipografía editorial) → ajuste de alto a la ventana (`useViewportFit`) por pedido del autor (las flechas y la imagen quedaban cortadas a 1917×905).

Verificado (CDP, 2026-12): 1917×905, 1534×724, 1440×900, 1366×768, 1280×800, 768×1024, 390×844, 360×800; teclado, clic en panel, diálogo del caso, swipe, EN, movimiento reducido, planeta WebGL. No verificado: Safari/iOS real, lectores de pantalla reales.

### Experiencia — I

`sections/Experience.jsx`. Línea de tiempo de 4 hitos (`experience.items`: remiseria, qubitor, utn, frontend), con línea ámbar que se llena con ScrollTrigger y botón "Ver proyecto" (`onOpenProject`) en los hitos con `project`. Columna "Ahora mismo" en `SpotlightCard`, con áreas de interés e idiomas (`now.languagesLabel`, `now.languages`: español nativo, inglés B1 de Cambridge).

### Skills: constelaciones técnicas — V (rediseñada en `1bc90b7`)

Archivos: `sections/Skills.jsx`, `Skills.module.css`, `skills/constellation.js` (+ `constellation.test.js`). Datos: `skills.branches` (4 categorías: IA aplicada, Interfaz, Backend y datos, Herramientas y entorno; 17 tecnologías con `tier` `practice` / `working` / `learning`, que se muestran como "Con autonomía", "Con asistencia de IA" y "En aprendizaje").

- **Escritorio (> 1080 px)**: mapa a la izquierda (8/12 columnas) y ficha a la derecha (4/12).
  - Cada categoría es una **constelación propia**. La tecnología de mayor experiencia va al centro y las demás ocupan las celdas libres más cercanas de una grilla hexagonal con leve desorden determinista. Ninguna caja (estrella, nombre y estado) se superpone.
  - Las líneas son un árbol de expansión mínima con penalización por cruzar nombres, más un único cierre de lazo si la categoría tiene 4 o más tecnologías.
  - Entre categorías hay solo dos "puentes" punteados (JavaScript–Node.js, Python–SQL). Un puente se omite si falta alguna de sus tecnologías.
  - Con 600 px o más por celda, el título de la categoría va a un costado (columna de 216 px). Si el mapa midiera 1240 px o más (`GRID.twoColsFrom`), la grilla pasaría a 2 columnas. Hoy no ocurre: el contenido tiene un máximo de 1200 px y el mapa ronda los 720–830 px.
  - El alto del mapa sale de los datos (`--map-h`). No hay posiciones fijas: escala con más tecnologías y categorías (está testeado con datos sintéticos).
- **Ficha**: categoría, contador y flechas; nombre; nivel; "Qué es y qué resuelve"; "Para qué la uso"; "Proyectos donde aparece".
  - Los proyectos se calculan con `projectsUsing(name)` cruzando el `stack` de cada proyecto, y cada uno abre con `onOpenProject`.
  - La ficha es `position: sticky` debajo del borde real del header (`--sticky-top`). Si no entra en la ventana, pasa a `data-tall` y acompaña el scroll.
  - Con 860 px de alto o menos, la ficha compacta su ritmo vertical para seguir fija con cualquier tecnología.
  - La columna del mapa se extiende 96 px sobre el aire inferior de la sección para que la ficha siga fija mientras se ve la última constelación.
  - Al elegir una tecnología con el encabezado de la ficha fuera de vista, la página se corre lo justo (`scrollByOffset`).
- **Tablet (≤ 1080 px)**: mapa a todo el ancho y ficha debajo. **Móvil (≤ 760 px)**: pestañas por categoría y lista con desplegables (sin mapa).
- Interacción: clic o teclado en las estrellas, hover que resalta las conexiones, flechas de la ficha. La animación de entrada y de selección se omite con movimiento reducido.

Verificado (CDP, 2026-12-08): sin superposiciones ni desbordes a 1917×905, 1534×726, 1440×900, 1366×768, 1280×800, 1280×650, 900×1000 y 390×844; ficha fija a 108 px durante el recorrido del mapa; sin `data-tall` en esos tamaños.

### Contacto — I

`sections/Contact.jsx`. Formulario con validación propia, campo trampa (honeypot), reCAPTCHA v2 explícito (sin clave del sitio el formulario funciona sin la casilla), envío con EmailJS (`VITE_EMAILJS_*`), espera de 30 s entre envíos persistida en `localStorage` (`vch-contact-last`; es solo cortesía, el límite real se configura en EmailJS). Copiar email. El botón de CV aparece cuando `personal.cv` deja de ser `null` (hoy es `null`).

### Caso de estudio — I

`projects/CaseStudy.jsx`. `<dialog>` modal (`useDialog`: foco atrapado, Escape, clic fuera, retorno del foco, scroll bloqueado) con forma de ficha compacta (D37): cabecera fija, información + capturas en un mockup 3D del dispositivo que representan (`DeviceMockup` + `device.js`), bloques Problema / Solución y arquitectura / Rol y contexto, detalle técnico completo plegable y barra inferior con demo, repositorio y anterior/siguiente (solo entre no bloqueados). Sin capturas muestra "Capturas en preparación".

### Paleta de comandos — I

`command/CommandPalette.jsx` (lazy). Ctrl/⌘ K desde cualquier lugar. Busca secciones, proyectos y acciones (idioma, sonido, copiar email, GitHub, LinkedIn).

### Transversal

- **i18n**: todo texto en `{ es, en }`; idioma persistido; `<html lang>` actualizado.
- **Movimiento reducido**: Lenis no arranca; entradas, autoplay, parallax y giros se omiten; el contenido queda visible.
- **Sonido**: clic suave con Web Audio, silenciable y persistido.
- **Fondo**: red generativa en canvas (`BackgroundCanvas`).

## Identidad visual

Fuente: `src/styles/tokens.css` (consolidado), estilos de cada módulo y pedidos del autor durante el rediseño.

| Aspecto | Decisión |
|---|---|
| Superficies | Carbón cálido, nunca negro puro: `--surface #101014` → `--surface-highest #26262e`. Bordes `--outline-variant #303036` |
| Texto | Crema `--on-surface #f0ede7`; secundario `--on-surface-variant #a19f9a` |
| Acento | Ámbar `--primary #efc995` (resplandores, estado activo, "experiencia real"); `--secondary #c9a674` |
| Tipografías | Display: Space Grotesk · Texto: Geist · Etiquetas: Space Mono · Hero: Inter 800 (heredado de la v2) |
| Escala | Tokens `--fs-*` con `clamp()` de escritorio a móvil; mínimo legible 11,5 px |
| Radios y espacios | `--r-sm 6px` … `--r-xl 24px`; `--section` y `--page-margin` fluidos; ancho máximo 1200 px |
| Movimiento | `--ease-state`, `--ease-surface`; GSAP `power3/power4.out`; animar solo `transform`/`opacity` |
| Iluminación | Halos ámbar suaves, "galería cálida" en el busto, Fresnel en el planeta |

**Principios pedidos explícitamente por el autor** (en evolución, aplican a cambios futuros):
- Controles propios, nada que parezca Bootstrap.
- Menos etiquetas en mayúsculas monoespaciadas y menos "píldoras": jerarquía editorial humana.
- Elementos integrados a la composición, no tarjetas encajonadas.
- **Aire**: no comprimir el diseño para que entre en pantalla. El autor rechazó explícitamente una versión comprimida de Skills.
- La navegación necesaria tiene que verse sin scrollear dentro de una sección pensada para una pantalla (Proyectos).
- Nada debe quedar oculto bajo el header fijo.
- El móvil se diseña a propósito, no se resuelve encogiendo el escritorio.

## Estado actual (resumen)

- **Hecho, verificado y confirmado en Git (sin push)**: rediseño de la estatua, carrusel en hélice de Proyectos (2.ª iteración + ajuste a la ventana), Skills como constelaciones con ficha fija. Tests y build pasan.
- **Hecho, verificado y confirmado (2026-12-10, `3529e44` y `06fc689`)**: revisión del contenido profesional (2026-12-08), caso de estudio con mockups, imágenes del agente y portadas de imagen única a tamaño completo en la placa (CDP a 1920×1000 y 390×844). CDP a 1440×900 y 390×844 en ES y EN, con los casos de Qubitor y del agente; sin desborde horizontal.
- **Pendiente del autor**: hacer push y publicar la V3 (no se hace sin su autorización), completar contenido personal (CV, más capturas de Qubitor, repositorio de Automotores) y configurar EmailJS en su panel.
- **Sin verificar**: dispositivos reales (Safari iOS, Android), lectores de pantalla reales y Lighthouse sobre el estado actual.

Lista completa y prioridades en [ROADMAP.md](ROADMAP.md); problemas en [KNOWN_ISSUES.md](KNOWN_ISSUES.md).

## Dónde seguir leyendo

| Tema | Archivo |
|---|---|
| Stack, estructura, flujos y diagramas | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Instalar, ejecutar, configurar, convenciones y verificación | [DEVELOPMENT.md](DEVELOPMENT.md) |
| Por qué se hizo así | [DECISIONS.md](DECISIONS.md) |
| Problemas resueltos y abiertos | [KNOWN_ISSUES.md](KNOWN_ISSUES.md) |
| Tareas y prioridades | [ROADMAP.md](ROADMAP.md) |
