// Fuente: este mismo repositorio (v3), su historial (v1 → v2 → v3) y la
// auditoría técnica de la Fase 1 (carpeta auditoria/).

export default {
  slug: 'portfolio',
  order: 5,
  year: '2026',
  kind: 'personal',
  title: { es: 'Este portfolio', en: 'This portfolio' },
  theme: { accent: '#efc995', glow: 'rgba(239, 201, 149, 0.2)' },

  card: {
    badge: { es: 'Publicado', en: 'Live' },
    detailLabel: { es: 'Detalle técnico', en: 'Technical detail' },
    detail: {
      es: 'Prerender estático, imágenes optimizadas, estatua 3D con carga diferida, animaciones con GSAP y contenido centralizado en datos.',
      en: 'Static prerendering, optimised images, a lazy-loaded 3D statue, GSAP animation and content centralised in data.',
    },
    stack: ['React', 'JavaScript', 'Three.js', 'Vite'],
  },

  tagline: {
    es: 'Mi sitio personal, tratado como un proyecto de ingeniería: auditado primero en seguridad, rendimiento, accesibilidad y SEO, y rediseñado después.',
    en: 'My personal site, treated as an engineering project: first audited for security, performance, accessibility and SEO, then redesigned.',
  },
  summary: {
    es: 'Tercera versión del sitio. Parte de la v2, de una auditoría técnica propia y de un sistema visual nuevo: estética editorial oscura, una estatua 3D interactiva en "Sobre mí", una hélice de proyectos alrededor de un planeta y constelaciones de tecnologías conectadas a los proyectos.',
    en: 'Third version of the site. It builds on v2, on my own technical audit and on a new visual system: dark editorial look, an interactive 3D statue in "About", a helix of projects around a planet and technology constellations connected to the projects.',
  },
  context: {
    es: 'Proyecto personal. Cada versión vive en su propia rama (v1, v2, v3).',
    en: 'Personal project. Each version lives on its own branch (v1, v2, v3).',
  },
  status: { es: 'Publicado.', en: 'Live.' },
  role: { es: 'Diseño y desarrollo', en: 'Design and development' },
  team: null,

  stack: ['React', 'JavaScript', 'HTML / CSS', 'GSAP', 'Three.js', 'Vite', 'Node.js', 'Git / GitHub'],
  stackNote: null,

  problem: {
    es: 'La v2 se veía bien, pero la auditoría encontró problemas reales: todo el contenido se generaba en el navegador (malo para SEO y para la primera carga), un favicon de 1,7 MB, un formulario que exigía iniciar sesión con Google, dependencias con vulnerabilidades y proyectos descritos con poca evidencia.',
    en: 'v2 looked good, but the audit found real problems: all content was rendered in the browser (bad for SEO and first load), a 1.7 MB favicon, a contact form that required Google sign-in, vulnerable dependencies and projects described with little evidence.',
  },
  goal: {
    es: 'Un sitio que cargue rápido, se lea bien sin JavaScript, muestre proyectos con capturas reales y sume interacciones con significado, no decoración.',
    en: 'A site that loads fast, reads well without JavaScript, shows projects with real screenshots and adds meaningful interactions rather than decoration.',
  },

  features: [
    {
      title: { es: 'Estatua 3D en "Sobre mí"', en: '3D statue in "About"' },
      text: {
        es: 'Un busto de mármol en Three.js con seis ideas orbitando alrededor de la cabeza. Al elegir una, la órbita la trae al frente y la estatua gira la mirada hacia ella.',
        en: 'A marble bust in Three.js with six ideas orbiting its head. Picking one brings it to the front and the statue turns to look at it.',
      },
    },
    {
      title: { es: 'Hélice de proyectos', en: 'Project helix' },
      text: {
        es: 'Navegable con botones, teclado y gestos táctiles; cada proyecto abre un caso de estudio con problema, decisiones, arquitectura y galería.',
        en: 'Navigable with buttons, keyboard and touch gestures; each project opens a case study with problem, decisions, architecture and gallery.',
      },
    },
    {
      title: { es: 'Constelaciones de tecnologías', en: 'Technology constellations' },
      text: {
        es: 'Cada tecnología muestra qué es, para qué la uso y en qué proyectos aparece. Esa relación se calcula a partir de los datos de cada proyecto.',
        en: 'Each technology shows what it is, what I use it for and which projects use it. That relationship is computed from each project’s data.',
      },
    },
    {
      title: { es: 'Contacto sin fricción', en: 'Frictionless contact' },
      text: {
        es: 'Formulario con validación y protección básica contra spam, sin pedir inicio de sesión.',
        en: 'A form with validation and basic spam protection, without asking you to sign in.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'Prerender estático', en: 'Static prerendering' },
      text: {
        es: 'El HTML se genera en el build con React, así el contenido está disponible desde el primer byte y para buscadores. El navegador después lo hidrata.',
        en: 'The HTML is generated at build time with React, so the content is there from the first byte and for search engines. The browser then hydrates it.',
      },
    },
    {
      title: { es: 'El 3D nunca bloquea', en: '3D never blocks' },
      text: {
        es: 'La estatua se descarga recién cuando la sección se acerca a la pantalla; mientras tanto, y sin WebGL, se ve una imagen fija del mismo busto.',
        en: 'The statue only downloads when its section approaches the viewport; until then, and without WebGL, a still image of the same bust is shown.',
      },
    },
    {
      title: { es: 'GSAP + Lenis con movimiento reducido', en: 'GSAP + Lenis with reduced motion' },
      text: {
        es: 'Desplazamiento suave y animaciones ligadas al scroll, que se desactivan si el sistema pide reducir el movimiento.',
        en: 'Smooth scrolling and scroll-linked animations, switched off when the system asks for reduced motion.',
      },
    },
    {
      title: { es: 'Menos dependencias', en: 'Fewer dependencies' },
      text: {
        es: 'Se quitaron Firebase Auth, react-hook-form, react-intersection-observer y framer-motion. Las fuentes se sirven desde el propio sitio.',
        en: 'Firebase Auth, react-hook-form, react-intersection-observer and framer-motion were removed. Fonts are served from the site itself.',
      },
    },
  ],

  architecture: {
    caption: {
      es: 'Del contenido al HTML publicado.',
      en: 'From content to published HTML.',
    },
    nodes: [
      { id: 'data', label: { es: 'Datos', en: 'Data' }, detail: { es: 'proyectos, perfil, skills', en: 'projects, profile, skills' } },
      { id: 'react', label: 'React', detail: { es: 'componentes', en: 'components' }, main: true },
      { id: 'build', label: 'Vite + prerender', detail: { es: 'HTML estático', en: 'static HTML' } },
      { id: 'host', label: 'Firebase Hosting', detail: { es: 'CSP y caché', en: 'CSP and caching' } },
      { id: 'motion', label: 'GSAP + Lenis', detail: { es: 'en el navegador', en: 'in the browser' } },
      { id: 'three', label: 'Three.js', detail: { es: 'busto, carga diferida', en: 'bust, lazy-loaded' } },
    ],
  },

  cover: {
    layout: 'browser-phone',
    media: ['projects/portfolio/inicio-escritorio', 'projects/portfolio/inicio-movil'],
  },

  gallery: [
    {
      id: 'web',
      label: { es: 'Escritorio', en: 'Desktop' },
      device: 'browser',
      items: [
        {
          media: 'projects/portfolio/inicio-escritorio',
          alt: { es: 'Inicio del portfolio con el nombre, los botones principales y la red de fondo.', en: 'Portfolio home with the name, main buttons and the background network.' },
          caption: { es: 'Inicio.', en: 'Home.' },
        },
        {
          media: 'projects/portfolio/sobre-mi-escritorio',
          alt: { es: 'Sección Sobre mí con el busto de mármol y las ideas orbitando alrededor de la cabeza.', en: 'About section with the marble bust and ideas orbiting its head.' },
          caption: { es: 'Sobre mí: la estatua.', en: 'About: the statue.' },
        },
        {
          media: 'projects/portfolio/skills-escritorio',
          alt: { es: 'Árbol de habilidades con el panel de detalle de una tecnología.', en: 'Skill tree with the detail panel of a technology.' },
          caption: { es: 'Árbol de habilidades.', en: 'Skill tree.' },
        },
      ],
    },
    {
      id: 'mobile',
      label: { es: 'Móvil', en: 'Mobile' },
      device: 'phone',
      items: [
        {
          media: 'projects/portfolio/inicio-movil',
          alt: { es: 'Inicio del portfolio en un teléfono.', en: 'Portfolio home on a phone.' },
          caption: { es: 'Inicio en móvil.', en: 'Home on mobile.' },
        },
      ],
    },
  ],

  links: {
    repo: 'https://github.com/ValenCh/PortfolioValenCh',
    demo: null,
  },
};
