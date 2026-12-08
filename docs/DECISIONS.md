# Decisiones técnicas y de diseño

Formato: **decisión** · contexto/problema · motivo · consecuencias/limitaciones · evidencia. Cuando el motivo original no está escrito en ningún lado, se indica "motivo no documentado". Las entradas del rediseño de diciembre de 2026 están en los commits `6a27805` (Sobre mí), `b425576` (Proyectos) y `1bc90b7` (Skills).

Fuentes: código y comentarios, historial de Git, notas locales no versionadas (`redisenio/README.md`, `auditoria/`) y pedidos explícitos del autor durante las sesiones de rediseño de diciembre de 2026.

## Contenido

- [Plataforma y build](#plataforma-y-build)
- [Dependencias](#dependencias)
- [Arquitectura de la UI](#arquitectura-de-la-ui)
- [Proyectos](#proyectos)
- [Skills](#skills)
- [Sobre mí](#sobre-mí)
- [Contacto y seguridad](#contacto-y-seguridad)

## Plataforma y build

**D1. Prerender estático + hidratación, sin framework SSR.**
Un sitio de una página necesita SEO y un primer pintado rápido, sin servidor. Se resolvió con `vite build --ssr` + `scripts/prerender.mjs` (inserta el HTML, el JSON-LD Person, robots.txt y sitemap.xml).
Consecuencia: el primer render del cliente debe coincidir con el del servidor. Idioma, sonido y medidas se aplican en efectos. Evidencia: commit `8b9254c`, `main.jsx`, `LanguageContext.jsx`.

**D2. Firebase Hosting con CSP estricta.**
El proyecto ya se publicaba ahí en la v2. La V3 endureció las cabeceras (commit `bcd7b75`).
Limitación: todo origen externo nuevo debe agregarse a la CSP.

**D3. Sin router; navegación por anclas con offset medido.**
El sitio es una sola página. `scrollToId` mide la isla del header en lugar de usar `scroll-padding-top`, porque las secciones tienen mucho padding superior y alinear su borde dejaba aire vacío arriba (comentario en `lib/motion.js`).

**D4. Manifiesto de imágenes generado (`media.json`).**
Permite tener `srcset`, `width` y `height` sin CLS, sin escribir dimensiones a mano. Convención: `<nombre>-<ancho>.webp`. Evidencia: `scripts/media-manifest.mjs`.

## Dependencias

**D5. GSAP + ScrollTrigger + Lenis en lugar de framer-motion.**
La V3 necesitaba timelines, animación ligada al scroll y un solo reloj para el scroll suave y los efectos por cuadro. framer-motion se quitó. Según `redisenio/README.md`, las skills oficiales de GSAP guiaron el uso de `useGSAP` con scope.
Consecuencia: todo lo animado debe limpiarse en `useGSAP`/cleanup.

**D6. three.js puro (sin React Three Fiber), en chunks diferidos.**
"Para que el chunk sea más chico" (comentario en `bustScene.js`). Solo se carga cuando la sección se acerca y hay WebGL. Hay respaldos (imagen fija, planeta CSS).

**D7. Se quitó Firebase Auth / SDK.**
La v2 exigía login con Google para enviar el formulario. La auditoría lo marcó como fricción sin seguridad real (`redisenio/README.md`). Quedaron variables `VITE_FIREBASE_*` sin uso en el `.env` local.

**D8. Se quitaron `react-hook-form` y `react-intersection-observer`.**
No se usaban o se reemplazaron por APIs nativas (`redisenio/README.md`).

**D9. Tests con `node --test`, sin framework.**
La lógica de geometría (hélice, constelaciones) es pura. Se testea en Node sin agregar dependencias (restricción del autor: "no instales dependencias sin una justificación técnica real"). Se agregó el script `test` a `package.json` (`b425576`).

**D10. SpotlightCard de React Bits (código copiado, no dependencia).**
Aporta una luz ámbar que sigue al cursor, en línea con la "iluminación ambiental". Se descartaron los efectos de texto de React Bits porque dependen de `motion` (`redisenio/README.md`). Licencia MIT + Commons Clause, anotada en el archivo.

## Arquitectura de la UI

**D11. Contrato único `onOpenProject(slug)` en `App`.**
Seis puntos de entrada abren proyectos. Centralizarlo permite tratar los bloqueados de una sola forma: en vez de abrir el caso de estudio, se lleva al carrusel con el evento `vch:show-project`.

**D12. Proyectos como archivos autodescubiertos (`import.meta.glob`).**
Agregar un archivo alcanza para que el proyecto aparezca en todo el sitio. El cruce con Skills se hace por `stack`, no con listas fijas, para no inventar relaciones (`redisenio/README.md`: por eso Figma y VS Code no muestran proyectos).

**D13. Estado de animación fuera de React.**
El carrusel y la estatua guardan su estado en `useRef` mutables y los mueve `gsap.ticker`. Así se evitan renders por cuadro. React solo maneja cambios discretos.

**D14. Medidas reales del viewport en variables CSS (`useViewportFit`)** (`b425576`).
Con 1917×905 y zoom, el escenario de Proyectos se salía de la pantalla y las flechas quedaban abajo. Las constantes CSS (`--header-h`, `100svh - Npx`) no seguían el alto real del header. El hook mide la isla del header y la cabecera de la sección.

## Proyectos

Historial del carrusel:

| Etapa | Qué era | Por qué cambió |
|---|---|---|
| V3 commiteada (`cd49015`) | Carrusel 3D con láminas laterales inclinadas, "Detalle técnico" y stack, según la maqueta | El autor pidió una órbita |
| Carrusel orbital 3D | Paneles orbitando | Iteración pedida: "espiral orbital continua" |
| Espiral continua | Hélice con copias de proyectos | Brief "Segunda iteración": los controles parecían Bootstrap, el título se cortaba, la placa era una caja, la hélice no era vertical real, había demasiadas etiquetas mono y píldoras, y el móvil no estaba pensado |
| **Actual** (`b425576`) | Hélice vertical con hueco frontal, placa integrada, navegación de una fila, tipografía editorial, ajuste a la ventana | — |

**D15. Copias de cada proyecto en la hélice.**
Con 4 proyectos la espiral se vería vacía y saltaría. Se repite cada proyecto (`copiesFor`) con un período múltiplo de `n`, así el giro es continuo y la copia solo "salta" detrás del planeta. Solo una copia por proyecto es interactiva (`restRange`). Lo cubren los tests de `helix.test.js`.

**D16. El siguiente proyecto a la derecha.**
Así el swipe hacia la izquierda trae el siguiente, como en cualquier carrusel. Está testeado.

**D17. Geometría en JS puro y render en CSS/SVG; el 3D solo en el planeta.**
La hélice es testeable en Node y funciona sin WebGL. El planeta es un shader procedural, sin texturas ni costuras (comentario en `planetScene.js`).

**D18. `transformPerspective` solo en los tweens de la placa.**
Puesto en los defaults del timeline, se aplicaba a los artículos. Su `transform` los volvía bloque contenedor de la placa, que en móvil se ubicaba mal y quedaba bajo el planeta. Ver [KNOWN_ISSUES.md](KNOWN_ISSUES.md#resueltos).

**D19. Scroll interno de la ficha (`.body`, `data-lenis-prevent`) solo como último recurso.**
Con el detalle abierto en 1280×800 el texto invadía la navegación. Se priorizaron la navegación en una fila, el título con tamaño en `svh` y el escenario más alto. El scroll interno queda como respaldo.

## Skills

Historial:

| Etapa | Qué era | Por qué cambió |
|---|---|---|
| V3 commiteada | Árbol de 3 ramas con conductos animados (maqueta) | — |
| Ajuste a la ventana | Se comprimió el mapa para que entrara en una pantalla | **Rechazado por el autor**: "comprimió el diseño… perdió el aire" |
| Layout calculado + ficha fija | Se recuperó el aire; la ficha `sticky` bajo el header real | Las tecnologías se leían como una cadena en zigzag |
| **Constelaciones** (`1bc90b7`) | Una constelación radial por categoría | — |
| **Ficha compacta en ventanas bajas** (`1bc90b7`) | Ritmo vertical reducido si el alto es ≤ 860 px; la columna del mapa se estira 96 px | Con zoom de 125 % la ficha no entraba, saltaba entre fija y suelta y su encabezado quedaba bajo el header |

**D20. Distribución calculada, sin posiciones a mano.**
El autor pidió que escale a más tecnologías y categorías. `layoutConstellations(branches, w, bridges)` devuelve posiciones, cajas y aristas. Los tests verifican que no haya superposiciones con datos reales y sintéticos.

**D21. Grilla hexagonal con desorden determinista para cada constelación.**
Una espiral de ángulo áureo daba columnas verticales. La grilla hexagonal reparte las tecnologías en todas las direcciones alrededor de la principal. El desorden sale de un hash del nombre: es estable entre renders y entre el servidor y el cliente.

**D22. Aristas: árbol de expansión mínima + un lazo, y solo dos puentes entre categorías.**
El autor pidió que se leyeran como constelaciones, no como una cadena continua. El árbol penaliza las líneas que cruzan nombres.

**D23. Ficha `sticky` en lugar de scroll interno.**
El autor pidió que nada quedara cortado bajo el header y no quería scroll anidado. El `top` sale de la medida real (`--sticky-top`). Si la ficha no entra, `data-tall` la deja acompañar el scroll. En ventanas bajas se compacta antes de llegar a eso.

**D24. Móvil (≤ 760 px) con pestañas y lista, sin mapa.**
La constelación no entra legible en 360–390 px. *El motivo exacto no está documentado; es lo implementado.*

## Sobre mí

**D25. Busto 3D real en lugar de la imagen de la maqueta.**
La imagen de la maqueta estaba en un servidor de Google que exige iniciar sesión, y era plana. Se usó "Marble Bust 01" de Poly Haven (CC0), optimizado con glTF-Transform (`redisenio/README.md`).

**D26. Proyección propia (`orbit.js`) idéntica a la cámara de three.**
Las etiquetas DOM coinciden con la escena con o sin WebGL.

## Contacto y seguridad

**D27. reCAPTCHA v2 + honeypot + espera entre envíos, sin login.**
Reemplaza el login con Google de la v2. La clave secreta vive solo en EmailJS. La espera es cortesía: el límite real se configura en el panel de EmailJS (commit `bcd7b75`, comentarios en `Contact.jsx`).

**D28. Remisería sin nombre de la empresa.**
El proyecto tiene fin comercial. Las capturas se regeneraron con la marca neutralizada (cabecera de `src/data/projects/remiseria.js`).
