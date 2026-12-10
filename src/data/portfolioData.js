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
  available: {
    es: 'Busco pasantía, trainee o junior · part-time · remoto o La Plata',
    en: 'Open to internship, trainee or junior roles · part-time · remote or La Plata',
  },
  greeting: { es: 'Hola, soy', en: "Hi, I'm" },
  tagline: {
    es: 'Estudiante de Ingeniería en Sistemas en la UTN FRLP. Integro modelos de lenguaje en aplicaciones y desarrollo con IA, revisando y probando lo que genera.',
    en: 'Information Systems Engineering student at UTN FRLP. I integrate language models into applications and build with AI, reviewing and testing what it produces.',
  },
  ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
  ctaContact: { es: 'Contactarme', en: 'Get in touch' },
  chips: {
    es: ['IA aplicada', 'APIs de LLM', 'React', 'TypeScript', 'Python', 'Git'],
    en: ['Applied AI', 'LLM APIs', 'React', 'TypeScript', 'Python', 'Git'],
  },
  scroll: { es: 'Scroll para explorar', en: 'Scroll to explore' },
};

export const about = {
  tag: { es: '// Sobre mí', en: '// About' },
  title: { es: ['Construyo con IA,', 'y verifico lo que hace.'], en: ['I build with AI,', 'and check what it does.'] },
  lead: {
    es: 'Soy Valentino Chiappini, estudiante de Ingeniería en Sistemas de Información en la UTN FRLP.',
    en: "I'm Valentino Chiappini, an Information Systems Engineering student at UTN FRLP.",
  },
  body: {
    es: 'Tengo más de la mitad de la carrera aprobada y estimo recibirme de Analista Universitario en 2027. Mis proyectos recientes combinan IA, seguridad y producto: en Qubitor integré Gemini para priorizar hallazgos de seguridad, participo en una app de remisería para un cliente real y desarrollo OmniNode, una idea propia sobre seguridad en redes Wi-Fi. Programo con asistencia de IA; mi parte está en decidir qué construir, revisar el código y comprobar que funcione.',
    en: "I've completed over half of my degree and expect to earn the intermediate Systems Analyst title in 2027. My recent projects bring together AI, security and product work: on Qubitor I integrated Gemini to prioritise security findings, I'm part of a ride-dispatch app built for a real client, and I'm developing OmniNode, my own idea for Wi-Fi network security. I write code with AI assistance; my job is deciding what to build, reviewing the code and making sure it works.",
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
      id: 'ai',
      icon: 'spark',
      title: { es: 'IA aplicada', en: 'Applied AI' },
      sub: { es: 'Modelos de lenguaje en producto', en: 'Language models in products' },
      detail: {
        es: 'Integro modelos de lenguaje con salidas estructuradas y límites definidos por código. En Qubitor, Gemini clasifica hallazgos de seguridad, pero no puede ocultarlos.',
        en: 'I integrate language models with structured outputs and limits enforced in code. On Qubitor, Gemini triages security findings but cannot hide them.',
      },
      link: { label: { es: 'Ver Qubitor', en: 'View Qubitor' }, project: 'qubitor' },
    },
    {
      id: 'studies',
      icon: 'school',
      title: { es: 'Ing. en Sistemas', en: 'Systems Engineering' },
      sub: { es: 'UTN FRLP · 4.º año', en: 'UTN FRLP · 4th year' },
      detail: {
        es: 'Más del 50 % de la carrera aprobada. Título intermedio de Analista Universitario estimado para 2027; ingeniería, para fines de 2028.',
        en: 'Over 50% of the degree completed. Intermediate Systems Analyst title expected in 2027; engineering degree by late 2028.',
      },
      link: { label: { es: 'Ver trayectoria', en: 'View journey' }, section: 'experiencia' },
    },
    {
      id: 'security',
      icon: 'lock',
      title: { es: 'Ciberseguridad', en: 'Cybersecurity' },
      sub: { es: 'El área que más quiero explorar', en: 'The area I most want to explore' },
      detail: {
        es: 'OmniNode, una idea propia, mide el riesgo de una red Wi-Fi y activa una VPN local ante posibles ataques Man-in-the-Middle.',
        en: 'OmniNode, my own idea, scores the risk of a Wi-Fi network and turns on a local VPN against possible Man-in-the-Middle attacks.',
      },
      link: { label: { es: 'Ver OmniNode', en: 'View OmniNode' }, project: 'omninode' },
    },
    {
      id: 'product',
      icon: 'laptop',
      title: { es: 'Cliente real', en: 'A real client' },
      sub: { es: 'Remisería · equipo de 5', en: 'Ride dispatch · team of 5' },
      detail: {
        es: 'Una app de remisería con panel web, app para pasajeros y conductores, pagos y seguimiento en tiempo real, para una empresa que quiere dejar su sistema actual.',
        en: 'A ride-dispatch system with a web admin panel, a passenger and driver app, payments and live tracking, for a company that wants to replace its current system.',
      },
      link: { label: { es: 'Ver el proyecto', en: 'View the project' }, project: 'remiseria' },
    },
    {
      id: 'stack',
      icon: 'code',
      title: { es: 'Tecnologías', en: 'Technologies' },
      sub: { es: 'React, IA, Git y más', en: 'React, AI, Git and more' },
      detail: {
        es: 'Con autonomía: React, Git y APIs de modelos de lenguaje. Con asistencia de IA: TypeScript, Python, Docker y bases de datos.',
        en: 'On my own: React, Git and language-model APIs. With AI assistance: TypeScript, Python, Docker and databases.',
      },
      link: { label: { es: 'Ver skills', en: 'View skills' }, section: 'skills' },
    },
    {
      id: 'goal',
      icon: 'bulb',
      title: { es: 'Qué busco', en: "What I'm after" },
      sub: { es: 'Pasantía o trainee · part-time', en: 'Internship or trainee · part-time' },
      detail: {
        es: 'Una pasantía o un puesto trainee o junior part-time, remoto o en La Plata, para sumar experiencia en un equipo mientras termino la carrera.',
        en: 'A part-time internship, trainee or junior role, remote or in La Plata, to gain team experience while I finish my degree.',
      },
      link: { label: { es: 'Contactarme', en: 'Get in touch' }, section: 'contacto' },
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
  noMedia: { es: 'Capturas en preparación', en: 'Screenshots coming soon' },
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
      id: 'remiseria',
      period: { es: '2026 — Presente', en: '2026 — Present' },
      current: true,
      role: { es: 'App de remisería · Seminario Integrador', en: 'Ride-dispatch app · Capstone seminar' },
      org: { es: 'UTN FRLP · equipo de 5, cliente real', en: 'UTN FRLP · team of 5, real client' },
      text: {
        es: 'Sistema para una remisería que quiere reemplazar su plataforma actual: backend en Laravel, panel web en React y app Android en React Native. Participo en las tres capas, programando con asistencia de IA.',
        en: 'A system for a ride-dispatch company replacing its current platform: Laravel backend, React web panel and React Native Android app. I work across all three layers, writing code with AI assistance.',
      },
      tags: ['Laravel', 'React', 'React Native', 'TypeScript'],
      project: 'remiseria',
    },
    {
      id: 'qubitor',
      period: { es: '2026', en: '2026' },
      role: { es: 'Qubitor · Desarrollo de Software Cloud', en: 'Qubitor · Cloud Software Development' },
      org: { es: 'UTN FRLP · equipo de 5', en: 'UTN FRLP · team of 5' },
      text: {
        es: 'Plataforma publicada de auditoría de seguridad para repositorios de GitHub. Estuve a cargo del módulo de integración con GitHub y del triage de hallazgos con IA, y de las correcciones de la auditoría final.',
        en: 'A live security auditing platform for GitHub repositories. I owned the GitHub integration and AI triage module, and the fixes from the final audit.',
      },
      tags: { es: ['IA aplicada', 'Seguridad', 'Python', 'React'], en: ['Applied AI', 'Security', 'Python', 'React'] },
      project: 'qubitor',
    },
    {
      id: 'utn',
      period: { es: '2023 — Presente', en: '2023 — Present' },
      current: true,
      role: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' },
      org: {
        es: 'Universidad Tecnológica Nacional — Facultad Regional La Plata',
        en: 'Universidad Tecnológica Nacional (UTN), La Plata',
      },
      text: {
        es: 'Más del 50 % de la carrera aprobada. Título intermedio de Analista Universitario de Sistemas estimado para 2027 y egreso como ingeniero, para fines de 2028.',
        en: 'Over 50% of the degree completed. Intermediate Systems Analyst title expected in 2027 and engineering degree by late 2028.',
      },
      tags: { es: ['Algoritmos', 'Bases de datos', 'Redes'], en: ['Algorithms', 'Databases', 'Networks'] },
    },
    {
      id: 'frontend',
      period: { es: '2021 — 2022', en: '2021 — 2022' },
      role: { es: 'Desarrollo web frontend', en: 'Frontend web development' },
      org: { es: 'Autodidacta y curso de Coderhouse (2022, con certificado)', en: 'Self-taught, plus a Coderhouse course (2022, certified)' },
      text: {
        es: 'Primero aprendí por mi cuenta, con videos y práctica; en 2022 hice el curso de frontend con React de Coderhouse. Aprendizaje por proyectos: HTML, CSS, JavaScript y React.',
        en: 'I first taught myself through videos and practice, then took Coderhouse’s React frontend course in 2022. Project-based learning: HTML, CSS, JavaScript and React.',
      },
      tags: ['HTML / CSS', 'JavaScript', 'React'],
      project: 'automotores',
    },
  ],
  viewProject: { es: 'Ver proyecto', en: 'View project' },
  now: {
    title: { es: 'Ahora mismo', en: 'Right now' },
    items: [
      { es: 'Terminando la app de la remisería para el Seminario Integrador.', en: 'Finishing the ride-dispatch app for my capstone seminar.' },
      { es: 'Preparando OmniNode para presentarlo como proyecto de investigación en 2027.', en: 'Preparing OmniNode to propose it as a research project in 2027.' },
      { es: 'Buscando una pasantía o un puesto trainee part-time.', en: 'Looking for a part-time internship or trainee role.' },
    ],
    interestsLabel: { es: 'Áreas de interés', en: 'Areas of interest' },
    interests: {
      es: ['IA aplicada', 'Ciberseguridad', 'Infraestructura y cloud'],
      en: ['Applied AI', 'Cybersecurity', 'Infrastructure and cloud'],
    },
    languagesLabel: { es: 'Idiomas', en: 'Languages' },
    languages: {
      es: ['Español (nativo)', 'Inglés B1 (Cambridge, 2022): leo documentación técnica y sigo charlas sin dificultad; la conversación es lo que menos practiqué'],
      en: ['Spanish (native)', 'English B1 (Cambridge, 2022): comfortable reading technical docs and following talks; speaking is my least practised skill'],
    },
  },
};

// practice = lo escribo y resuelvo solo · working = lo uso con IA y entiendo,
// reviso y pruebo el código · learning = lo usé dependiendo de la IA o lo
// estoy aprendiendo. Fuente: autoevaluación del autor (2026-12-08).
export const tiers = {
  practice: { es: 'Con autonomía', en: 'Independent' },
  working: { es: 'Con asistencia de IA', en: 'AI-assisted' },
  learning: { es: 'En aprendizaje', en: 'Learning' },
};

export const skills = {
  tag: { es: '// Skills · Constelación técnica', en: '// Skills · Tech constellation' },
  title: { es: 'Con qué trabajo', en: 'What I work with' },
  subtitle: {
    es: 'Cada tecnología indica cuánta autonomía tengo con ella: si la uso solo, con asistencia de IA o si la estoy aprendiendo. Elegí una para ver para qué la uso y en qué proyectos aparece.',
    en: 'Each technology shows how independently I work with it: on my own, with AI assistance, or still learning. Pick one to see what I use it for and which projects use it.',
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
      id: 'ai',
      title: { es: 'IA aplicada', en: 'Applied AI' },
      text: { es: 'Modelos de lenguaje dentro de aplicaciones.', en: 'Language models inside applications.' },
      skills: [
        {
          name: 'LLM APIs', tier: 'practice', icon: 'spark',
          desc: { es: 'Las APIs de modelos de lenguaje (Gemini, Claude, OpenAI) para sumar razonamiento y texto a una aplicación.', en: 'Language-model APIs (Gemini, Claude, OpenAI) for adding reasoning and text generation to an application.' },
          use: { es: 'Triage de hallazgos de seguridad en Qubitor y decisiones del agente de trading, con control de cuota, caché y alternativa si la API falla.', en: 'Security-finding triage in Qubitor and the trading agent’s decisions, with quota control, caching and a fallback when the API fails.' },
        },
        {
          name: 'Prompting', tier: 'practice', icon: 'code',
          desc: { es: 'Escribir instrucciones para el modelo y pedirle respuestas con un esquema fijo (salida estructurada) que el código pueda validar.', en: 'Writing instructions for the model and asking for answers in a fixed schema (structured output) that code can validate.' },
          use: { es: 'Respuestas con esquema, validación en código y límites que la IA no puede saltear (por ejemplo, no puede ocultar un hallazgo).', en: 'Schema-bound responses, validation in code and limits the AI cannot bypass (for example, it cannot hide a finding).' },
        },
        {
          name: 'AI agents', tier: 'practice', icon: 'bulb',
          desc: { es: 'Un modelo que usa herramientas en un ciclo: consulta datos, razona, decide y actúa.', en: 'A model that uses tools in a loop: it gathers data, reasons, decides and acts.' },
          use: { es: 'El agente de trading simulado: herramientas de mercado, cartera y riesgo, con la ejecución validada por código.', en: 'The simulated trading agent: market, portfolio and risk tools, with execution validated by code.' },
        },
        {
          name: 'Python', tier: 'working', icon: 'py',
          desc: { es: 'Lenguaje versátil, muy usado en IA, automatización y backend.', en: 'A versatile language widely used for AI, automation and backend work.' },
          use: { es: 'El backend de Qubitor (FastAPI) y el agente de trading.', en: 'Qubitor’s backend (FastAPI) and the trading agent.' },
        },
      ],
    },
    {
      id: 'interface',
      title: { es: 'Interfaz', en: 'Interface' },
      text: { es: 'Web y móvil.', en: 'Web and mobile.' },
      skills: [
        {
          name: 'React', tier: 'practice', icon: 'react',
          desc: { es: 'Biblioteca para construir interfaces web interactivas con piezas reutilizables.', en: 'A library for building interactive web interfaces from reusable pieces.' },
          use: { es: 'Componentes, estado y pantallas completas: este portfolio, el panel web de la remisería y vistas de Qubitor.', en: 'Components, state and full screens: this portfolio, the ride-dispatch web panel and Qubitor views.' },
        },
        {
          name: 'HTML / CSS', tier: 'practice', icon: 'html',
          desc: { es: 'La base estructural y visual de la web.', en: 'The structural and visual foundation of the web.' },
          use: { es: 'Maquetado semántico y accesible, tokens de diseño y layouts responsivos.', en: 'Semantic, accessible markup, design tokens and responsive layouts.' },
        },
        {
          name: 'JavaScript', tier: 'working', icon: 'js',
          desc: { es: 'El lenguaje del navegador para dar interactividad y lógica a la interfaz.', en: 'The browser’s language for interactivity and interface logic.' },
          use: { es: 'Lógica de interfaz, interacciones y animación.', en: 'Interface logic, interactions and animation.' },
        },
        {
          name: 'TypeScript', tier: 'working', icon: 'ts',
          desc: { es: 'JavaScript con tipos, para detectar errores antes de ejecutar.', en: 'JavaScript with types, to catch errors before running the code.' },
          use: { es: 'Panel web y app móvil de la remisería, y el frontend de Qubitor.', en: 'The ride-dispatch web panel and mobile app, and Qubitor’s frontend.' },
        },
        {
          name: 'React Native', tier: 'working', icon: 'react',
          desc: { es: 'React para apps móviles nativas desde un solo código.', en: 'React for native mobile apps from a single codebase.' },
          use: { es: 'La app de pasajeros y conductores de la remisería (Expo, Android).', en: 'The ride-dispatch passenger and driver app (Expo, Android).' },
        },
      ],
    },
    {
      id: 'data',
      title: { es: 'Backend y datos', en: 'Backend and data' },
      text: { es: 'Servidores, APIs y bases de datos.', en: 'Servers, APIs and databases.' },
      skills: [
        {
          name: 'SQL', tier: 'working', icon: 'sql',
          desc: { es: 'El lenguaje de las bases de datos relacionales (MySQL, PostgreSQL).', en: 'The language of relational databases (MySQL, PostgreSQL).' },
          use: { es: 'Consultas y modelos de datos en la remisería (MySQL) y en Qubitor (PostgreSQL).', en: 'Queries and data models in the ride-dispatch app (MySQL) and Qubitor (PostgreSQL).' },
        },
        {
          name: 'Laravel', tier: 'learning', icon: 'laravel',
          desc: { es: 'Framework de PHP para construir APIs y aplicaciones web.', en: 'A PHP framework for building APIs and web applications.' },
          use: { es: 'El backend de la remisería, escrito en gran parte con asistencia de IA.', en: 'The ride-dispatch backend, written largely with AI assistance.' },
        },
        {
          name: 'Node.js', tier: 'learning', icon: 'node',
          desc: { es: 'Entorno para ejecutar JavaScript fuera del navegador.', en: 'A runtime for executing JavaScript outside the browser.' },
          use: { es: 'Scripts de build, como el prerender y la optimización de imágenes de este sitio.', en: 'Build scripts, such as this site’s prerender and image optimisation.' },
        },
        {
          name: 'Azure', tier: 'learning', icon: 'cloud',
          desc: { es: 'Plataforma en la nube para alojar servicios e infraestructura.', en: 'A cloud platform for hosting services and infrastructure.' },
          use: { es: 'Lo estoy empezando a aprender.', en: 'I’m starting to learn it.' },
        },
      ],
    },
    {
      id: 'tools',
      title: { es: 'Herramientas y entorno', en: 'Tools and environment' },
      text: { es: 'Trabajo diario e infraestructura.', en: 'Everyday work and infrastructure.' },
      skills: [
        {
          name: 'Docker', tier: 'working', icon: 'docker',
          desc: { es: 'Contenedores para empaquetar una aplicación con su entorno.', en: 'Containers that package an application with its environment.' },
          use: { es: 'Entornos de desarrollo y despliegue de la remisería y de Qubitor.', en: 'Development and deployment environments for the ride-dispatch app and Qubitor.' },
        },
        {
          name: 'Linux', tier: 'working', icon: 'terminal',
          desc: { es: 'El sistema operativo de referencia para servidores y desarrollo.', en: 'The reference operating system for servers and development.' },
          use: { es: 'Terminal y entorno base de servicios y contenedores.', en: 'The terminal and base environment for services and containers.' },
        },
        {
          name: 'Git / GitHub', tier: 'practice', icon: 'git',
          desc: { es: 'Control de versiones para registrar cambios y trabajar en equipo.', en: 'Version control to track changes and work as a team.' },
          use: { es: 'Ramas, merges, conflictos y pull requests en proyectos de equipo como Qubitor.', en: 'Branches, merges, conflicts and pull requests in team projects such as Qubitor.' },
        },
        {
          name: 'Figma', tier: 'practice', icon: 'figma',
          desc: { es: 'Herramienta de diseño de interfaces y prototipado.', en: 'An interface design and prototyping tool.' },
          use: { es: 'Bocetar pantallas y flujos antes de pasar a código.', en: 'Sketching screens and flows before moving to code.' },
        },
      ],
    },
  ],
};

export const contact = {
  tag: { es: '// Contacto', en: '// Contact' },
  title: { es: '¿Conversamos?', en: "Let's talk" },
  intro: {
    es: 'Busco una pasantía o un puesto trainee o junior part-time, remoto o en La Plata. Si tu equipo trabaja con IA aplicada, seguridad o producto, escribime.',
    en: "I'm looking for a part-time internship, trainee or junior role, remote or in La Plata. If your team works on applied AI, security or product, get in touch.",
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
    label: { es: '// Caso de estudio', en: '// Case study' },
    project: { es: 'Proyecto', en: 'Project' },
    of: { es: 'de', en: 'of' },
    stack: { es: 'Tecnologías', en: 'Technologies' },
    problem: { es: 'Problema', en: 'Problem' },
    solution: { es: 'Solución y arquitectura', en: 'Solution and architecture' },
    roleContext: { es: 'Rol y contexto', en: 'Role and context' },
    details: { es: 'Detalle técnico completo', en: 'Full technical detail' },
    overview: { es: 'Resumen', en: 'Overview' },
    features: { es: 'Qué hace', en: 'What it does' },
    decisions: { es: 'Decisiones técnicas', en: 'Technical decisions' },
    stackNote: { es: 'Sobre el stack', en: 'About the stack' },
    screens: { es: 'Capturas', en: 'Screenshots' },
    prevShot: { es: 'Captura anterior', en: 'Previous screenshot' },
    nextShot: { es: 'Captura siguiente', en: 'Next screenshot' },
    enlarge: { es: 'ampliar', en: 'enlarge' },
    repo: { es: 'Repositorio', en: 'Repository' },
    demo: { es: 'Ver demo', en: 'Live demo' },
    navigation: { es: 'Otros proyectos', en: 'Other projects' },
    prev: { es: 'Anterior', en: 'Previous' },
    next: { es: 'Siguiente', en: 'Next' },
  },
};
