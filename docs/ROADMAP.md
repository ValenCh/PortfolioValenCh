# Roadmap y estado de tareas

Revisado el 2026-12-08. Solo incluye tareas respaldadas por el código, los marcadores `// PENDIENTE:`, Git o pedidos del autor. Las ideas sin compromiso van en [Mejoras posibles](#mejoras-posibles-no-comprometidas) y no son tareas del proyecto.

Prioridad: **Alta** = bloquea publicar o perder trabajo · **Media** = calidad o contenido · **Baja** = mantenimiento.

## Completado y verificado

| Tarea | Verificación |
|---|---|
| Rediseño confirmado en Git (sin push) | `6a27805` Sobre mí · `b425576` Proyectos · `1bc90b7` Skills · `128e8f2` responsive |
| README, `.gitignore` y memoria técnica (`CLAUDE.md`, `docs/`) | Commit de documentación del 2026-12-08 |
| V3 base: sistema visual, secciones, estatua 3D, casos de estudio, prerender, reCAPTCHA, CSP | Commits `8b9254c`…`8a88b94`. Validación de la época en `redisenio/README.md` (Puppeteer 31/31, Lighthouse) |
| Proyectos: hélice vertical (2.ª iteración) + ajuste a la ventana | CDP en 8 tamaños; teclado, swipe, diálogo, EN, movimiento reducido, WebGL; `helix.test.js` 9/9 |
| Skills: constelaciones + ficha fija + ficha compacta en ventanas bajas | CDP en 8 tamaños, sin superposiciones ni desborde, ficha fija en 108 px; `constellation.test.js` 5/5 |
| Sobre mí: rediseño de la estatua | CDP en una etapa anterior de esta misma serie de sesiones |
| Rediseño del caso de estudio: ficha compacta + mockups 3D por dispositivo (D37). Commit `06fc689` | lint, tests 18/18 (`device.test.js` 4/4) y build; Chrome headless en 1920×1080, 1440×900, 1366×768, 1280×720, 820×1180, 390×844 y 360×740 con los 4 proyectos publicados: sin desborde horizontal, captura sin deformar, barra inferior visible, Escape/clic fuera/retorno del foco, zoom, movimiento reducido; teléfono, tablet y monitor probados con datos temporales (2026-12-08) |
| Revisión del contenido profesional (perfil, textos ES/EN, Qubitor y agente, Skills, Experiencia, metadatos, `og.png`). Commits `3529e44` y `06fc689` | lint, tests 14/14 y build; CDP a 1440×900 y 390×844 en ES y EN, casos de Qubitor y del agente; sin desborde (2026-12-08) |

## Implementado, pendiente de validación

| Tarea | Falta | Cómo se comprueba |
|---|---|---|
| Todo el rediseño actual en dispositivos reales | Probar en Safari iOS, Android y Firefox | Recorrer Proyectos (swipe, autoplay, placa), Skills (pestañas en móvil, ficha fija en escritorio) y Sobre mí |
| Rendimiento tras el rediseño | Lighthouse móvil y escritorio sobre `npm run build` | Comparar con 93/100/100/100 (móvil) y 100×4 (escritorio) |
| Accesibilidad con lector de pantalla | NVDA o VoiceOver en el carrusel, las constelaciones y la estatua | Anuncios correctos, orden de foco, sin elementos ocultos alcanzables |
| Imágenes del agente de trading (2026-12-10) | Verlas en el navegador | Portada en la tarjeta del carrusel y las dos imágenes en el caso de estudio, en 360 px y en escritorio |
| Capturas de Qubitor: dashboard en escritorio + resultado en móvil, portada `browser-phone` (2026-12-21) | Verlas en el navegador | Portada en el carrusel y las dos capturas (notebook y teléfono) en el caso de estudio, en 360 px y en escritorio |
| OmniNode y la remisería publicados: se quitó `locked: true` (2026-12-21) | Verlos en el navegador | Sin candado ni desenfoque en el carrusel, buscador, Skills y Experiencia; "Explorar caso de estudio" abre el caso completo |

## Pendiente

| Tarea | Prioridad | Archivos | Depende de | Hecho cuando |
|---|---|---|---|---|
| Commit de la revisión de contenido | **Alta** | `src/`, `index.html`, `public/` | Autorización del autor | Cambios confirmados en `cvV3` |
| Push y publicación de la V3 | **Alta** | `dist/`, Firebase | Autorización del autor; decidir cómo se integra `cvV3` en `main` | El sitio en línea muestra la V3 |
| Configurar EmailJS (orígenes, límite, reCAPTCHA en la plantilla) | Media | panel externo | Autor | Un envío de prueba funciona y otro origen es rechazado |
| Revisar el upstream de `cvV3` | Baja | Git | Autor | `git branch -vv` muestra el upstream elegido |
| Limpiar `VITE_FIREBASE_*` del `.env` local | Baja | `.env` | Autor | — |

## Bloqueado (falta información del autor)

| Tarea | Archivo | Dato faltante |
|---|---|---|
| Botón de CV | `portfolioData.js` → `personal.cv` | PDF del CV |
| Enlace al repositorio de Qubitor (KNOWN_ISSUES A12) | `projects/qubitor.js` → `links.repo` | Si se mantiene la URL con el usuario de la compañera |
| Repositorio de Automotores | `projects/automotores.js` → `links.repo` | URL del repositorio |

Resueltos en la revisión del 2026-12-08: roles de OmniNode y de la remisería, idiomas, modalidad buscada y la experiencia freelance (se quitó: no existió).

## En desarrollo

Nada en curso al cerrar esta memoria. La última tarea (ficha de Skills en ventanas bajas) quedó terminada y verificada. Proyectos y Skills siguen abiertos a nuevas iteraciones visuales del autor: respetar los principios de [PROJECT_MEMORY.md](PROJECT_MEMORY.md#identidad-visual) y no reintroducir lo de [KNOWN_ISSUES.md](KNOWN_ISSUES.md#resueltos).

## Mejoras posibles (no comprometidas)

Ideas surgidas al auditar. **No son pedidos del autor**; no implementarlas sin que lo pida.

- Versionar un script de verificación visual (hoy los scripts de CDP eran temporales).
- Declarar `engines` en `package.json` (Node `^20.19 || >=22.12`).
- Versión en inglés indexable (`/en/` prerenderizado con `hreflang`). Hoy solo se prerenderiza el español.
- Script que genere `og.png` desde el hero (hoy es una captura manual, D35).
