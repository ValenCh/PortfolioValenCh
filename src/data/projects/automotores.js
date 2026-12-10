// Fuente: portfolioData.js de la v2 (proyecto "App Web — Proyecto personal")
// y la demo pública https://hilarious-sundae-80c333.netlify.app/
// (título "Automotores"; usa Bootstrap 5.2, Font Awesome y un carrito en JS
// con persistencia en localStorage — verificado en el código publicado).

export default {
  slug: 'automotores',
  order: 6,
  year: '2022',
  kind: 'personal',
  title: 'Automotores',
  theme: { accent: '#c9a6ff', glow: 'rgba(201, 166, 255, 0.2)' },

  card: {
    badge: { es: 'Demo en Netlify', en: 'Demo on Netlify' },
    detailLabel: { es: 'Detalle técnico (fundamentos)', en: 'Technical detail (fundamentals)' },
    detail: {
      es: 'Maquetado responsivo sobre Bootstrap 5.2, estilos en SASS y un carrito que persiste en localStorage manipulando el DOM directamente.',
      en: 'Responsive layout on Bootstrap 5.2, SASS styles and a cart persisted in localStorage by manipulating the DOM directly.',
    },
    stack: ['HTML / CSS', 'SASS', 'JavaScript', 'Bootstrap'],
  },

  tagline: {
    es: 'El sitio de una concesionaria ficticia, con catálogo y carrito, hecho para consolidar fundamentos de frontend.',
    en: 'A website for a fictional car dealership, with a catalogue and a cart, built to consolidate frontend fundamentals.',
  },
  summary: {
    es: 'Proyecto personal de práctica: maquetado responsivo, estilos organizados con SASS e interactividad con JavaScript, incluido un carrito de compras que se guarda en el navegador.',
    en: 'A personal practice project: responsive layout, styles organised with SASS and JavaScript interactivity, including a shopping cart saved in the browser.',
  },
  context: {
    es: 'Proyecto personal de la etapa de formación en desarrollo frontend.',
    en: 'Personal project from my frontend training period.',
  },
  status: { es: 'Publicado (demo en Netlify).', en: 'Live (demo on Netlify).' },
  role: { es: 'Desarrollo frontend', en: 'Frontend development' },
  team: null,

  stack: ['HTML / CSS', 'SASS', 'JavaScript', 'Bootstrap'],
  stackNote: null,

  problem: {
    es: 'Después de aprender las bases, necesitaba un proyecto completo que obligara a resolver un maquetado responsivo real, organizar estilos y manejar estado en el navegador sin depender de un framework de JavaScript.',
    en: 'After learning the basics, I needed a complete project that forced me to solve a real responsive layout, organise styles and handle state in the browser without a JavaScript framework.',
  },
  goal: {
    es: 'Construir un sitio de varias páginas con carrusel de destacados, catálogo y carrito de compras persistente.',
    en: 'Build a multi-page site with a featured carousel, a catalogue and a persistent shopping cart.',
  },

  features: [
    {
      title: { es: 'Maquetado responsivo', en: 'Responsive layout' },
      text: {
        es: 'Navegación con menú desplegable, carrusel de modelos destacados y bloques de contenido que se adaptan a cada pantalla, sobre la grilla de Bootstrap.',
        en: 'Navigation with a dropdown menu, a featured models carousel and content blocks that adapt to every screen, on the Bootstrap grid.',
      },
    },
    {
      title: { es: 'Carrito persistente', en: 'Persistent cart' },
      text: {
        es: 'Los autos agregados y el total se guardan en localStorage, así el carrito sigue ahí al cambiar de página o volver más tarde.',
        en: 'Added cars and the total are saved in localStorage, so the cart is still there when changing pages or coming back later.',
      },
    },
    {
      title: { es: 'JavaScript sin frameworks', en: 'Framework-free JavaScript' },
      text: {
        es: 'La lógica del carrito manipula el DOM directamente: renderiza los productos, recalcula el total y sincroniza el almacenamiento.',
        en: 'The cart logic manipulates the DOM directly: it renders products, recalculates the total and keeps storage in sync.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'Un script de carrito compartido', en: 'A shared cart script' },
      text: {
        es: 'Al reutilizar el script principal en otras páginas aparecían errores, así que separé la visualización del carrito en su propio archivo. Fue una primera lección práctica sobre acoplamiento entre páginas.',
        en: 'Reusing the main script on other pages caused errors, so I split the cart view into its own file. It was a first hands-on lesson about coupling between pages.',
      },
    },
  ],

  architecture: {
    caption: {
      es: 'Un sitio estático: todo ocurre en el navegador.',
      en: 'A static site: everything happens in the browser.',
    },
    cols: 3,
    rows: 2,
    nodes: [
      { id: 'pages', x: 0, y: 0, label: { es: 'Páginas HTML', en: 'HTML pages' }, detail: { es: 'inicio, catálogo, carrito', en: 'home, catalogue, cart' }, main: true },
      { id: 'styles', x: 0, y: 1, label: { es: 'Estilos', en: 'Styles' }, detail: 'SASS + Bootstrap' },
      { id: 'cart', x: 1, y: 0, label: { es: 'Carrito', en: 'Cart' }, detail: 'JavaScript' },
      { id: 'storage', x: 2, y: 0, label: 'localStorage', detail: { es: 'productos y total', en: 'items and total' } },
      { id: 'host', x: 2, y: 1, label: 'Netlify', detail: { es: 'hosting estático', en: 'static hosting' } },
    ],
    edges: [
      { from: 'styles', to: 'pages' },
      { from: 'pages', to: 'cart' },
      { from: 'cart', to: 'storage' },
      { from: 'pages', to: 'host', dashed: true },
    ],
  },

  cover: {
    layout: 'browser-phone',
    media: ['projects/automotores/inicio-escritorio', 'projects/automotores/inicio-movil'],
  },

  gallery: [
    {
      id: 'site',
      label: { es: 'Demo publicada', en: 'Live demo' },
      device: 'browser',
      items: [
        { media: 'projects/automotores/inicio-escritorio', alt: { es: 'Inicio del sitio Automotores con un carrusel de autos destacados.', en: 'Automotores home page with a featured cars carousel.' }, caption: { es: 'Inicio en escritorio.', en: 'Home on desktop.' } },
      ],
    },
    {
      id: 'mobile',
      label: { es: 'Móvil', en: 'Mobile' },
      device: 'phone',
      items: [
        { media: 'projects/automotores/inicio-movil', alt: { es: 'Inicio del sitio Automotores en un teléfono.', en: 'Automotores home page on a phone.' }, caption: { es: 'Inicio en móvil.', en: 'Home on mobile.' } },
      ],
    },
  ],

  links: {
    // PENDIENTE: enlace al repositorio específico (hoy no se conoce cuál es).
    repo: null,
    demo: 'https://hilarious-sundae-80c333.netlify.app/',
  },
};
