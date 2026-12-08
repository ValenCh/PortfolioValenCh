// ============================================================
// CONTENIDO DEL SITIO — ES / EN
// Editá este archivo para actualizar textos. Los proyectos viven en
// ./projects/<slug>.js (uno por archivo).
// Los valores traducibles usan { es, en } y se resuelven con t(valor, idioma).
// Regla: no se inventan datos. Lo pendiente se deja en null y se oculta.
// ============================================================

export const personal = {
  name: 'Valentino Chiappini',
  firstName: 'Valentino',
  lastName: 'Chiappini',
  monogram: 'VCh',
  email: 'valentino.chiappini10@gmail.com',
  location: { es: 'La Plata, Buenos Aires', en: 'La Plata, Buenos Aires' },
  country: 'Argentina',
  available: true,
  siteUrl: 'https://portfoliovalench.web.app',
  github: { url: 'https://github.com/ValenCh', label: 'github.com/ValenCh' },
  linkedin: { url: 'https://www.linkedin.com/in/valentino-chiappini/', label: 'linkedin.com/in/valentino-chiappini' },
  // PENDIENTE: CV en PDF. Al completarlo aparece el botón en contacto.
  cv: null,
};

export const nav = [
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'experiencia', label: { es: 'Experiencia', en: 'Experience' } },
  { id: 'skills', label: { es: 'Skills', en: 'Skills' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const hero = {
  available: { es: 'Disponible para trabajar', en: 'Available for work' },
  greeting: { es: 'Hola, soy', en: "Hi, I'm" },
  tagline: {
    es: 'Construyo experiencias web con foco en calidad, rendimiento y diseño.',
    en: 'I build web experiences focused on quality, performance and design.',
  },
  ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
  ctaContact: { es: 'Contactarme', en: 'Get in touch' },
  chips: {
    es: ['React', 'JavaScript', 'Python', 'HTML / CSS', 'SASS', 'IA & Automatización', 'Ciberseguridad'],
    en: ['React', 'JavaScript', 'Python', 'HTML / CSS', 'SASS', 'AI & Automation', 'Cybersecurity'],
  },
  scroll: { es: 'Scroll para explorar', en: 'Scroll to explore' },
};

export const about = {
  tag: { es: '// Sobre mí', en: '// About' },
  title: { es: ['Una mente siempre en', 'construcción.'], en: ['A mind always', 'under construction.'] },
  lead: {
    es: 'Soy Valentino Chiappini, estudiante de Ingeniería en Sistemas de Información en la UTN FRLP.',
    en: "I'm Valentino Chiappini, an Information Systems Engineering student at UTN FRLP.",
  },
  body: {
    es: 'Desarrollo, investigo y creo soluciones digitales con foco en la calidad, el rendimiento y la innovación. Busco mi primera experiencia laboral formal en un equipo donde pueda crecer, aprender y aportar desde el primer día.',
    en: "I build, research and create digital solutions focused on quality, performance and innovation. I'm looking for my first formal job on a team where I can grow, learn and contribute from day one.",
  },
  ctaMore: { es: 'Conocer más', en: 'Learn more' },
  ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
  statueLabel: {
    es: 'Busto de mármol con seis ideas que orbitan alrededor de la cabeza.',
    en: 'Marble bust with six ideas orbiting its head.',
  },
  orbitLabel: { es: 'Lo que tengo en la cabeza', en: "What's on my mind" },
  hintKicker: { es: '{n} ideas en órbita', en: '{n} ideas in orbit' },
  hint: {
    es: 'Explorá las ideas que orbitan alrededor de mi perfil.',
    en: 'Explore the ideas orbiting around my profile.',
  },
  pinned: { es: 'Fijada', en: 'Pinned' },
  dragHint: { es: 'Arrastrá el busto para girarlo', en: 'Drag the bust to turn it' },
  // Seis ideas en órbita. `link` lleva a una sección (#id) o abre un proyecto.
  orbit: [
    {
      id: 'web',
      icon: 'code',
      title: { es: 'Desarrollo web', en: 'Web development' },
      sub: { es: 'Experiencias digitales', en: 'Digital experiences' },
      detail: {
        es: 'Desarrollo web limpio y funcional, con foco en calidad, rendimiento y diseño.',
        en: 'Clean, functional web development focused on quality, performance and design.',
      },
      link: { label: { es: 'Ver proyectos', en: 'View projects' }, section: 'proyectos' },
    },
    {
      id: 'studies',
      icon: 'school',
      title: { es: 'Ing. en Sistemas', en: 'Systems Engineering' },
      sub: { es: 'UTN FRLP · 4.º año', en: 'UTN FRLP · 4th year' },
      detail: {
        es: 'Estudiante de 4.º año de Ingeniería en Sistemas de Información en la UTN Facultad Regional La Plata.',
        en: 'Fourth-year Information Systems Engineering student at UTN La Plata Regional Faculty.',
      },
      link: { label: { es: 'Ver trayectoria', en: 'View journey' }, section: 'experiencia' },
    },
    {
      id: 'security',
      icon: 'lock',
      title: { es: 'Ciberseguridad', en: 'Cybersecurity' },
      sub: { es: 'Análisis y prevención', en: 'Analysis and prevention' },
      detail: {
        es: 'Ciberseguridad defensiva: en OmniNode, evaluación de redes Wi-Fi y detección de ataques Man-in-the-Middle sin root.',
        en: 'Defensive security: in OmniNode, Wi-Fi network assessment and Man-in-the-Middle detection without root.',
      },
      link: { label: { es: 'Ver OmniNode', en: 'View OmniNode' }, project: 'omninode' },
    },
    {
      id: 'ai',
      icon: 'spark',
      title: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
      sub: { es: 'Automatización y ML', en: 'Automation and ML' },
      detail: {
        es: 'Interés activo en inteligencia artificial, automatización de procesos y machine learning: es el área en la que más quiero crecer.',
        en: 'Active interest in artificial intelligence, process automation and machine learning: the area I most want to grow in.',
      },
      link: null,
    },
    {
      id: 'stack',
      icon: 'laptop',
      title: { es: 'Tecnologías', en: 'Technologies' },
      sub: { es: 'React, Python, JS y más', en: 'React, Python, JS and more' },
      detail: {
        es: 'Stack principal: React, JavaScript, Python, HTML, CSS y SASS.',
        en: 'Main stack: React, JavaScript, Python, HTML, CSS and SASS.',
      },
      link: { label: { es: 'Ver skills', en: 'View skills' }, section: 'skills' },
    },
    {
      id: 'research',
      icon: 'bulb',
      title: { es: 'Investigación', en: 'Research' },
      sub: { es: 'OmniNode · LINSI', en: 'OmniNode · LINSI' },
      detail: {
        es: 'Investigación aplicada en el LINSI (UTN FRLP), en el proyecto OmniNode.',
        en: 'Applied research at LINSI (UTN FRLP), on the OmniNode project.',
      },
      link: { label: { es: 'Ver OmniNode', en: 'View OmniNode' }, project: 'omninode' },
    },
  ],
};

export const projectsSection = {
  tag: { es: '// Proyectos', en: '// Projects' },
  title: { es: 'Trabajo seleccionado', en: 'Selected work' },
  prev: { es: 'Proyecto anterior', en: 'Previous project' },
  next: { es: 'Proyecto siguiente', en: 'Next project' },
  explore: { es: 'Explorar caso de estudio', en: 'Explore case study' },
  carouselLabel: { es: 'Carrusel de proyectos', en: 'Project carousel' },
  slideOf: { es: 'de', en: 'of' },
  goTo: { es: 'Ver {title}', en: 'View {title}' },
  autoplayPause: { es: 'Pausar el recorrido automático', en: 'Pause autoplay' },
  autoplayPlay: { es: 'Reanudar el recorrido automático', en: 'Resume autoplay' },
  statusLabel: { es: 'Estado', en: 'Status' },
  stackLabel: { es: 'Tecnologías', en: 'Technologies' },
  orbitHint: {
    es: 'Elegí un proyecto de la órbita para traerlo al frente, o usá ← →.',
    en: 'Pick a project from the orbit to bring it forward, or use ← →.',
  },
  lead: {
    es: 'Proyectos en órbita alrededor de un mismo núcleo: lo que construyo y cómo lo pienso.',
    en: 'Projects orbiting a single core: what I build and how I think about it.',
  },
  prevShort: { es: 'Anterior', en: 'Previous' },
  nextShort: { es: 'Siguiente', en: 'Next' },
  comingSoon: { es: 'Próximamente', en: 'Coming soon' },
  lockedNote: {
    es: 'Sigo trabajando en este proyecto. Pronto vas a poder ver el caso completo.',
    en: "I'm still working on this project. The full case study is coming soon.",
  },
};

export const kinds = {
  research: { es: 'Investigación I+D', en: 'R&D research' },
  team: { es: 'Equipo', en: 'Team' },
  personal: { es: 'Personal', en: 'Personal' },
};

export const experience = {
  tag: { es: '// Experiencia', en: '// Experience' },
  title: { es: 'Mi trayectoria', en: 'My journey' },
  items: [
    {
      id: 'freelance',
      period: { es: '2026 — Presente', en: '2026 — Present' },
      current: true,
      role: { es: 'Desarrollador web freelance', en: 'Freelance web developer' },
      org: { es: 'Proyectos independientes', en: 'Independent projects' },
      text: {
        es: 'Desarrollo de sitios web y aplicaciones para clientes, con gestión completa del proyecto: relevamiento, diseño, desarrollo y entrega.',
        en: 'Building websites and applications for clients, owning the whole project: discovery, design, development and delivery.',
      },
      tags: ['React', 'JavaScript', 'SASS', 'HTML / CSS'],
    },
    {
      id: 'omninode',
      period: { es: '2026 — Presente', en: '2026 — Present' },
      current: true,
      role: { es: 'Proyecto de investigación OmniNode', en: 'OmniNode research project' },
      org: {
        es: 'LINSI — Laboratorio de Investigación en Nuevas Tecnologías / Ciberseguridad, UTN FRLP',
        en: 'LINSI — New Technologies / Cybersecurity Research Lab, UTN FRLP',
      },
      text: {
        es: 'Framework defensivo móvil para detectar ataques Man-in-the-Middle en redes Wi-Fi públicas y evaluar el riesgo de la red al conectarse.',
        en: 'A defensive mobile framework to detect Man-in-the-Middle attacks on public Wi-Fi and assess network risk on connection.',
      },
      tags: { es: ['Ciberseguridad', 'Android VpnService'], en: ['Cybersecurity', 'Android VpnService'] },
      project: 'omninode',
    },
    {
      id: 'utn',
      period: { es: '2023 — Presente', en: '2023 — Present' },
      role: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' },
      org: {
        es: 'Universidad Tecnológica Nacional — Facultad Regional La Plata (4.º año)',
        en: 'National Technological University — La Plata Regional Faculty (4th year)',
      },
      text: {
        es: 'Formación en algoritmos, estructuras de datos, programación orientada a objetos, bases de datos y redes. Participación activa en proyectos académicos grupales, como el sistema para una remisería.',
        en: 'Training in algorithms, data structures, object-oriented programming, databases and networks. Active participation in group academic projects, such as the system for a car service company.',
      },
      tags: { es: ['Algoritmos', 'Bases de datos', 'Redes'], en: ['Algorithms', 'Databases', 'Networks'] },
      project: 'remiseria',
    },
    {
      id: 'frontend',
      period: { es: '2021 — 2022', en: '2021 — 2022' },
      role: { es: 'Desarrollo web frontend', en: 'Frontend web development' },
      org: { es: 'Formación autodidacta y curso en Coderhouse (online)', en: 'Self-taught and Coderhouse course (online)' },
      text: {
        es: 'Curso intensivo de desarrollo frontend con foco en React. Aprendizaje práctico a través de proyectos, cubriendo HTML, CSS, Sass, JavaScript y React.',
        en: 'Intensive frontend course focused on React. Hands-on learning through projects covering HTML, CSS, Sass, JavaScript and React.',
      },
      tags: ['HTML / CSS', 'SASS', 'JavaScript', 'React'],
      project: 'automotores',
    },
  ],
  viewProject: { es: 'Ver proyecto', en: 'View project' },
  now: {
    title: { es: 'Ahora mismo', en: 'Right now' },
    items: [
      { es: 'Cursando 4.º año de Ingeniería en Sistemas de Información.', en: 'In the 4th year of Information Systems Engineering.' },
      { es: 'Investigando en el LINSI con el proyecto OmniNode.', en: 'Researching at LINSI on the OmniNode project.' },
      { es: 'Buscando mi primera experiencia laboral formal.', en: 'Looking for my first formal job.' },
    ],
    interestsLabel: { es: 'Áreas de interés', en: 'Areas of interest' },
    interests: {
      es: ['Automatización de procesos', 'Inteligencia artificial', 'Ciberseguridad', 'Machine learning', 'DevOps'],
      en: ['Process automation', 'Artificial intelligence', 'Cybersecurity', 'Machine learning', 'DevOps'],
    },
  },
};

export const tiers = {
  practice: { es: 'Experiencia real', en: 'Hands-on experience' },
  working: { es: 'Conocimiento sólido', en: 'Working knowledge' },
  learning: { es: 'Aprendiendo', en: 'Learning' },
};

export const skills = {
  tag: { es: '// Skills · Constelación técnica', en: '// Skills · Tech constellation' },
  title: { es: 'Mi arsenal tecnológico', en: 'My tech toolkit' },
  subtitle: {
    es: 'Las herramientas, lenguajes y tecnologías que uso para construir soluciones. Elegí una tecnología para ver para qué la uso y en qué proyectos aparece.',
    en: 'The tools, languages and technologies I use to build things. Pick one to see what I use it for and which projects use it.',
  },
  legendLabel: { es: 'Estado', en: 'State' },
  mapLabel: { es: 'Mapa de tecnologías', en: 'Technology map' },
  categoriesLabel: { es: 'Categorías', en: 'Categories' },
  mapCaption: { es: '{n} tecnologías · {c} categorías', en: '{n} technologies · {c} categories' },
  prev: { es: 'Tecnología anterior', en: 'Previous technology' },
  next: { es: 'Tecnología siguiente', en: 'Next technology' },
  whatIs: { es: 'Qué es y qué resuelve', en: 'What it is and what it solves' },
  whatFor: { es: 'Para qué la uso', en: 'What I use it for' },
  appearsIn: { es: 'Proyectos donde aparece', en: 'Projects that use it' },
  open: { es: 'Abrir', en: 'Open' },
  noProjects: {
    es: 'Todavía no tiene un caso de estudio publicado en el portfolio.',
    en: 'No case study published in the portfolio yet.',
  },
  branches: [
    {
      id: 'interface',
      title: { es: 'Interfaz', en: 'Interface' },
      text: { es: 'Experiencias digitales y componentes.', en: 'Digital experiences and components.' },
      skills: [
        {
          name: 'React', tier: 'practice', icon: 'react',
          desc: { es: 'Biblioteca para construir interfaces web interactivas con piezas reutilizables.', en: 'A library for building interactive web interfaces from reusable pieces.' },
          use: { es: 'Estructurar pantallas complejas, manejar estado y mantener componentes limpios entre vistas.', en: 'Structuring complex screens, handling state and keeping components clean across views.' },
        },
        {
          name: 'HTML / CSS', tier: 'practice', icon: 'html',
          desc: { es: 'La base estructural y visual de la web para maquetar diseños fieles y accesibles.', en: 'The structural and visual foundation of the web, for faithful and accessible layouts.' },
          use: { es: 'Maquetado semántico, sistemas de diseño con tokens, jerarquía tipográfica y layouts responsivos.', en: 'Semantic markup, token-based design systems, typographic hierarchy and responsive layouts.' },
        },
        {
          name: 'SASS', tier: 'practice', icon: 'sass',
          desc: { es: 'Preprocesador de CSS para organizar estilos de forma modular.', en: 'A CSS preprocessor for organising styles in a modular way.' },
          use: { es: 'Variables, mixins y hojas de estilo ordenadas en sitios estáticos.', en: 'Variables, mixins and tidy stylesheets in static sites.' },
        },
        {
          name: 'JavaScript', tier: 'working', icon: 'js',
          desc: { es: 'El lenguaje del navegador para dar interactividad y lógica a la interfaz.', en: 'The browser’s language for adding interactivity and logic to the interface.' },
          use: { es: 'Manipulación del DOM, interacciones, animaciones y canvas.', en: 'DOM manipulation, interactions, animation and canvas.' },
        },
      ],
    },
    {
      id: 'logic',
      title: { es: 'Lenguajes y lógica', en: 'Languages and logic' },
      text: { es: 'Algoritmos y fundamentos.', en: 'Algorithms and foundations.' },
      skills: [
        {
          name: 'Python', tier: 'working', icon: 'py',
          desc: { es: 'Lenguaje versátil y legible, muy usado en automatización, scripts y datos.', en: 'A versatile, readable language widely used for automation, scripting and data.' },
          use: { es: 'Scripts, automatización de tareas, prototipos rápidos y resolución de algoritmos.', en: 'Scripts, task automation, quick prototypes and algorithm problems.' },
        },
        {
          name: 'Java', tier: 'learning', icon: 'java',
          desc: { es: 'Lenguaje orientado a objetos muy usado en sistemas empresariales.', en: 'An object-oriented language widely used in enterprise systems.' },
          use: { es: 'Modelado de dominios con tipado fuerte en la carrera.', en: 'Strongly-typed domain modelling at university.' },
        },
        {
          name: 'Node.js', tier: 'learning', icon: 'node',
          desc: { es: 'Entorno para ejecutar JavaScript fuera del navegador.', en: 'A runtime for executing JavaScript outside the browser.' },
          use: { es: 'Scripts de build, como el prerender y la optimización de imágenes de este sitio.', en: 'Build scripts, such as this site’s prerender and image optimisation.' },
        },
        {
          name: 'C', tier: 'learning', icon: 'c',
          desc: { es: 'Lenguaje de bajo nivel clave para entender memoria y sistema.', en: 'A low-level language key to understanding memory and the system.' },
          use: { es: 'Estructuras de datos, manejo de memoria y fundamentos de sistemas operativos.', en: 'Data structures, memory management and operating system fundamentals.' },
        },
      ],
    },
    {
      id: 'tools',
      title: { es: 'Herramientas', en: 'Tools' },
      text: { es: 'Entorno e infraestructura.', en: 'Environment and infrastructure.' },
      skills: [
        {
          name: 'Git / GitHub', tier: 'practice', icon: 'git',
          desc: { es: 'Control de versiones para registrar cambios y trabajar en equipo.', en: 'Version control to track changes and work as a team.' },
          use: { es: 'Trabajo por ramas (este portfolio tiene una por versión) e historial ordenado.', en: 'Branch-based work (this portfolio has one per version) and a tidy history.' },
        },
        {
          name: 'VS Code', tier: 'practice', icon: 'vscode',
          desc: { es: 'Editor de código extensible para desarrollar y depurar.', en: 'An extensible code editor for building and debugging.' },
          use: { es: 'Mi entorno diario de programación y depuración.', en: 'My everyday environment for coding and debugging.' },
        },
        {
          name: 'Figma', tier: 'practice', icon: 'figma',
          desc: { es: 'Herramienta de diseño de interfaces y prototipado.', en: 'An interface design and prototyping tool.' },
          use: { es: 'Bocetar pantallas y flujos antes de pasar a código.', en: 'Sketching screens and flows before moving to code.' },
        },
        {
          name: 'Docker', tier: 'learning', icon: 'docker',
          desc: { es: 'Contenedores para empaquetar una aplicación con su entorno.', en: 'Containers that package an application with its environment.' },
          use: { es: 'Entornos reproducibles de desarrollo y despliegue.', en: 'Reproducible development and deployment environments.' },
        },
        {
          name: 'Linux', tier: 'learning', icon: 'terminal',
          desc: { es: 'El sistema operativo de referencia para servidores y desarrollo.', en: 'The reference operating system for servers and development.' },
          use: { es: 'Terminal, permisos y entorno base para servicios y contenedores.', en: 'Terminal, permissions and the base environment for services and containers.' },
        },
        {
          name: 'Azure', tier: 'learning', icon: 'cloud',
          desc: { es: 'Plataforma en la nube para alojar servicios e infraestructura.', en: 'A cloud platform for hosting services and infrastructure.' },
          use: { es: 'Exploración de despliegues en la nube.', en: 'Exploring cloud deployments.' },
        },
      ],
    },
  ],
};

export const contact = {
  tag: { es: '// Contacto', en: '// Contact' },
  title: { es: '¿Conversamos sobre tu equipo o proyecto?', en: 'Shall we talk about your team or project?' },
  intro: {
    es: 'Estoy buscando mi primera experiencia laboral. Si tu equipo busca a alguien con ganas de aprender, crecer y aportar desde el primer día, me encantaría conocerlos.',
    en: "I'm looking for my first job. If your team needs someone eager to learn, grow and contribute from day one, I'd love to meet you.",
  },
  copy: { es: 'Copiar email', en: 'Copy email' },
  copied: { es: 'Email copiado', en: 'Email copied' },
  form: {
    name: { es: 'Nombre', en: 'Name' },
    namePh: { es: 'Tu nombre o empresa', en: 'Your name or company' },
    email: { es: 'Correo electrónico', en: 'Email' },
    emailPh: { es: 'nombre@empresa.com', en: 'name@company.com' },
    message: { es: 'Mensaje', en: 'Message' },
    messagePh: { es: 'Contame brevemente sobre la posición o el proyecto…', en: 'Tell me briefly about the role or the project…' },
    send: { es: 'Enviar mensaje', en: 'Send message' },
    sending: { es: 'Enviando…', en: 'Sending…' },
    success: { es: 'Mensaje enviado. Te respondo a la brevedad.', en: "Message sent. I'll get back to you soon." },
    error: { es: 'No se pudo enviar. Probá de nuevo o escribime al email.', en: "Couldn't send it. Try again or email me directly." },
    wait: { es: 'Esperá unos segundos antes de enviar otro mensaje.', en: 'Please wait a few seconds before sending another message.' },
    captcha: { es: 'Marcá la casilla "No soy un robot" para enviar.', en: 'Tick the "I\'m not a robot" box to send.' },
    captchaLoading: { es: 'Cargando verificación…', en: 'Loading verification…' },
    captchaFailed: {
      es: 'No se pudo cargar la verificación. Recargá la página o escribime al email.',
      en: "The verification couldn't load. Reload the page or email me directly.",
    },
    errors: {
      name: { es: 'Escribí tu nombre (2 caracteres o más).', en: 'Enter your name (2 characters or more).' },
      email: { es: 'Revisá el email: no parece válido.', en: "Check the email: it doesn't look valid." },
      message: { es: 'Contame un poco más (10 caracteres o más).', en: 'Tell me a bit more (10 characters or more).' },
    },
  },
};

export const footer = {
  rights: { es: 'La Plata, Argentina', en: 'La Plata, Argentina' },
  version: 'VCh.',
  top: { es: 'Volver arriba', en: 'Back to top' },
};

export const ui = {
  skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  navLabel: { es: 'Navegación principal', en: 'Main navigation' },
  langGroup: { es: 'Idioma', en: 'Language' },
  cta: { es: 'Hablemos', en: "Let's talk" },
  menuOpen: { es: 'Abrir menú', en: 'Open menu' },
  menuClose: { es: 'Cerrar menú', en: 'Close menu' },
  palette: { es: 'Abrir navegación rápida', en: 'Open quick navigation' },
  paletteTitle: { es: 'Navegación rápida', en: 'Quick navigation' },
  palettePh: { es: 'Buscá una sección, un proyecto o una acción…', en: 'Search a section, a project or an action…' },
  paletteEmpty: { es: 'Sin resultados', en: 'No results' },
  paletteGroups: {
    sections: { es: 'Secciones', en: 'Sections' },
    projects: { es: 'Proyectos', en: 'Projects' },
    actions: { es: 'Acciones', en: 'Actions' },
  },
  switchLang: { es: 'Switch to English', en: 'Cambiar a español' },
  close: { es: 'Cerrar', en: 'Close' },
  case: {
    back: { es: 'Volver', en: 'Back' },
    problem: { es: 'El problema', en: 'The problem' },
    goal: { es: 'El objetivo', en: 'The goal' },
    features: { es: 'Qué hace', en: 'What it does' },
    architecture: { es: 'Arquitectura', en: 'Architecture' },
    gallery: { es: 'Galería', en: 'Gallery' },
    decisions: { es: 'Decisiones', en: 'Decisions' },
    stack: { es: 'Stack', en: 'Stack' },
    context: { es: 'Contexto', en: 'Context' },
    status: { es: 'Estado', en: 'Status' },
    role: { es: 'Rol', en: 'Role' },
    team: { es: 'Equipo', en: 'Team' },
    year: { es: 'Año', en: 'Year' },
    repo: { es: 'Repositorio', en: 'Repository' },
    demo: { es: 'Ver demo', en: 'Live demo' },
    next: { es: 'Siguiente proyecto', en: 'Next project' },
  },
};
