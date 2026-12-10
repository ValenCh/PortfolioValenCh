// Fuente: Proyectos/OminNode/OmniNode_Especificacion_Tecnica_Maestra.md,
// capturas reales del prototipo (et_inicio2/3.png) y el diseño de
// interfaz exportado de Google Stitch (DIseño_google_stitch.html).

export default {
  slug: 'omninode',
  order: 2,
  year: '2026',
  // En desarrollo: se muestra con candado y sin caso de estudio.
  locked: true,
  kind: 'personal',
  title: 'OmniNode',
  theme: { accent: '#aebcff', glow: 'rgba(174, 188, 255, 0.22)' },

  card: {
    badge: { es: 'Prototipo Android', en: 'Android prototype' },
    detailLabel: { es: 'Detalle técnico (prototipo Android)', en: 'Technical detail (Android prototype)' },
    detail: {
      es: 'Calcula un Security Score (0–100), filtra tráfico con una VPN local sobre una interfaz TUN (Android VpnService) y contrasta resoluciones DNS con DNS over HTTPS (DoH).',
      en: 'Computes a Security Score (0–100), filters traffic through a local VPN over a TUN interface (Android VpnService) and cross-checks DNS answers against DNS over HTTPS (DoH).',
    },
    stack: ['Kotlin', 'Android VpnService', 'DNS over HTTPS', 'SQLite'],
  },

  tagline: {
    es: 'Un framework defensivo móvil que evalúa el riesgo de una red Wi-Fi al conectarse y detecta ataques Man-in-the-Middle sin root.',
    en: 'A defensive mobile framework that scores the risk of a Wi-Fi network on connection and detects Man-in-the-Middle attacks without root.',
  },
  summary: {
    es: 'Proyecto personal, a partir de una idea propia. Calcula un Security Score de la red, filtra tráfico con una VPN local sobre una interfaz TUN y compara resoluciones DNS contra DNS over HTTPS para detectar manipulaciones.',
    en: 'A personal project based on my own idea. It computes a network Security Score, filters traffic through a local VPN over a TUN interface and cross-checks DNS answers against DNS over HTTPS to detect tampering.',
  },
  context: {
    es: 'Proyecto personal: la idea, la investigación de factibilidad y el prototipo son míos. Lo voy a proponer como proyecto de investigación en 2027.',
    en: 'A personal project: the idea, the feasibility research and the prototype are mine. I plan to propose it as a research project in 2027.',
  },
  status: {
    es: 'En pausa: prototipo funcional en Android (mide la seguridad de la red, activa la VPN local, muestra detalles y alertas).',
    en: 'On hold: a working Android prototype (scores the network, turns on the local VPN, shows details and alerts).',
  },
  // Confirmado por el autor (2026-12-08): idea e investigación propias; código escrito con IA.
  role: {
    es: 'Idea, investigación de factibilidad y desarrollo del prototipo, con el código escrito con asistencia de IA.',
    en: 'Idea, feasibility research and prototype development, with the code written with AI assistance.',
  },
  team: null,

  stack: ['Kotlin', 'Android VpnService', 'DNS over HTTPS', 'SQLite'],
  stackNote: {
    es: 'Stack del prototipo actual en Android. Una versión para iOS (Swift + NetworkExtension) quedó planificada en la especificación técnica.',
    en: 'Stack of the current Android prototype. An iOS version (Swift + NetworkExtension) is planned in the technical specification.',
  },

  problem: {
    es: 'En redes Wi-Fi públicas o semipúblicas, los usuarios de celulares quedan expuestos a ataques Man-in-the-Middle: ARP spoofing, puntos de acceso falsos (Rogue AP y Evil Twin), manipulación de DNS y portales cautivos fraudulentos. Esos ataques pueden robar credenciales y tokens de sesión de apps bancarias, de correo o de comercio electrónico. La pregunta de investigación es hasta dónde un sistema operativo móvil permite defenderse de forma activa y local, sin privilegios de root ni jailbreak.',
    en: 'On public or semi-public Wi-Fi, phone users are exposed to Man-in-the-Middle attacks: ARP spoofing, rogue access points (Rogue AP and Evil Twin), DNS tampering and fraudulent captive portals. These attacks can steal credentials and session tokens from banking, email or e-commerce apps. The research question is how far a mobile OS lets an app defend itself actively and locally, without root or jailbreak.',
  },
  goal: {
    es: 'Diseñar, implementar de forma experimental y evaluar un framework que estime el riesgo de la red al momento de conectarse y aplique filtrado y detección de intrusiones localmente, dentro de las restricciones de Android e iOS.',
    en: 'Design, experimentally implement and evaluate a framework that estimates network risk at connection time and applies local filtering and intrusion detection, within the constraints of Android and iOS.',
  },

  features: [
    {
      title: { es: 'Security Score de la red', en: 'Network Security Score' },
      text: {
        es: 'Una puntuación de 0 a 100 que combina indicadores observables (cifrado del punto de acceso, consistencia de SSID/BSSID, resolución DNS, portales cautivos) normalizados y ponderados en bandas de riesgo bajo, medio, alto y crítico. Se recalcula ante cada evento de red.',
        en: 'A 0–100 score built from observable indicators (access point encryption, SSID/BSSID consistency, DNS resolution, captive portals), normalised and weighted into low, medium, high and critical risk bands. It is recalculated on every network event.',
      },
    },
    {
      title: { es: 'Firewall local con VPN sobre TUN', en: 'Local firewall over a TUN VPN' },
      text: {
        es: 'Una interfaz virtual local (VpnService en Android, NetworkExtension en iOS) intercepta el tráfico del dispositivo y aplica políticas según el nivel de riesgo, trabajando sobre metadatos de conexión.',
        en: 'A local virtual interface (VpnService on Android, NetworkExtension on iOS) intercepts device traffic and applies policies based on the risk level, working on connection metadata.',
      },
    },
    {
      title: { es: 'Validación cruzada de DNS', en: 'DNS cross-validation' },
      text: {
        es: 'Un cliente DNS over HTTPS (RFC 8484) contrasta la resolución local con un resolutor cifrado de confianza. Una discrepancia es uno de los indicadores más fuertes de DNS hijacking.',
        en: 'A DNS over HTTPS client (RFC 8484) compares the local resolution with a trusted encrypted resolver. A mismatch is one of the strongest signals of DNS hijacking.',
      },
    },
    {
      title: { es: 'Modo de auditoría pasiva', en: 'Passive audit mode' },
      text: {
        es: 'Si el sistema niega el permiso de VPN o ya hay otra VPN activa, la app no falla: sigue evaluando el riesgo solo con metadatos y lo informa con claridad.',
        en: "If the OS denies the VPN permission or another VPN is already active, the app doesn't fail: it keeps assessing risk from metadata alone and says so clearly.",
      },
    },
    {
      title: { es: 'IDS y respuesta proporcional', en: 'IDS and proportional response' },
      text: {
        es: 'Un motor de detección basado en reglas y correlación de eventos genera alertas y acciones de contención acordes a la severidad, evitando bloqueos automáticos excesivos.',
        en: 'A rule-based detection engine with event correlation raises alerts and containment actions matched to severity, avoiding overly aggressive automatic blocking.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'No prometer lo que la plataforma no permite', en: "Don't promise what the platform can't do" },
      text: {
        es: 'Sin un certificado instalado por el propio usuario, ninguna app puede inspeccionar tráfico TLS. Por eso las políticas trabajan sobre metadatos (IP, puertos, patrones DNS, volumen) y la limitación queda documentada como regla no negociable.',
        en: 'Without a certificate installed by the user, no app can inspect TLS traffic. Policies therefore work on metadata (IPs, ports, DNS patterns, volume) and the limitation is documented as a non-negotiable rule.',
      },
    },
    {
      title: { es: 'Fail-open en lugar de eBPF', en: 'Fail-open instead of eBPF' },
      text: {
        es: 'Los hooks eBPF del kernel requieren root. Se adoptó el mismo patrón conceptual en espacio de usuario: los flujos largos ya validados dejan de inspeccionarse en profundidad para ahorrar CPU y batería.',
        en: 'Kernel eBPF hooks require root. The same idea was adopted in user space: long-lived flows that were already validated skip deep inspection to save CPU and battery.',
      },
    },
    {
      title: { es: 'Degradación controlada como requisito', en: 'Graceful degradation as a requirement' },
      text: {
        es: 'El modo de auditoría pasiva no es un caso de error sino un modo de operación diseñado, para que la protección básica nunca se apague en cadena.',
        en: "Passive audit mode isn't an error path but a designed operating mode, so basic protection never fails in cascade.",
      },
    },
    {
      title: { es: 'Un nombre propio', en: 'A name of its own' },
      text: {
        es: 'El proyecto nació como "NetGuard", pero ese nombre coincide con un firewall Android de código abierto muy conocido. Se renombró a OmniNode para evitar conflictos de marca y de autoría.',
        en: 'The project started as "NetGuard", but that name matches a well-known open-source Android firewall. It was renamed OmniNode to avoid trademark and authorship conflicts.',
      },
    },
  ],

  architecture: {
    caption: {
      es: 'Los cuatro módulos del sistema y cómo fluye la información entre ellos.',
      en: 'The four system modules and how information flows between them.',
    },
    cols: 5,
    rows: 3,
    nodes: [
      { id: 'ctx', x: 0, y: 0, label: { es: 'Recolector de contexto', en: 'Context collector' }, detail: { es: 'SSID, BSSID, cifrado', en: 'SSID, BSSID, encryption' } },
      { id: 'doh', x: 0, y: 2, label: { es: 'Cliente DoH', en: 'DoH client' }, detail: 'RFC 8484' },
      { id: 'score', x: 1, y: 1, label: 'Scoring Engine', detail: 'Security Score', main: true },
      { id: 'vpn', x: 2, y: 0, label: { es: 'Interceptación local', en: 'Local interception' }, detail: 'VPN / TUN' },
      { id: 'passive', x: 2, y: 2, label: { es: 'Auditoría pasiva', en: 'Passive audit' }, detail: { es: 'degradación', en: 'degradation' } },
      { id: 'rules', x: 3, y: 0, label: { es: 'Motor de reglas', en: 'Rules engine' }, detail: { es: 'filtrado', en: 'filtering' } },
      { id: 'ids', x: 3, y: 1, label: { es: 'IDS local', en: 'Local IDS' }, detail: { es: 'correlación', en: 'correlation' }, main: true },
      { id: 'resp', x: 4, y: 1, label: { es: 'Respuesta', en: 'Response' }, detail: { es: 'contención', en: 'containment' } },
      { id: 'log', x: 4, y: 2, label: { es: 'Registro local', en: 'Local log' }, detail: 'SQLite' },
      { id: 'ui', x: 4, y: 0, label: { es: 'Interfaz', en: 'Interface' }, detail: { es: 'alertas', en: 'alerts' } },
    ],
    edges: [
      { from: 'ctx', to: 'score' },
      { from: 'doh', to: 'score' },
      { from: 'doh', to: 'ids' },
      { from: 'score', to: 'vpn' },
      { from: 'score', to: 'passive' },
      { from: 'vpn', to: 'passive', dashed: true },
      { from: 'vpn', to: 'rules' },
      { from: 'rules', to: 'ids' },
      { from: 'ids', to: 'resp' },
      { from: 'resp', to: 'ui' },
      { from: 'resp', to: 'log' },
      { from: 'ids', to: 'score', dashed: true },
    ],
  },

  cover: {
    layout: 'phones',
    media: ['projects/omninode/inicio-riesgo-medio', 'projects/omninode/diseno-riesgo-critico'],
  },

  gallery: [
    {
      id: 'prototype',
      label: { es: 'Prototipo en Android', en: 'Android prototype' },
      device: 'phone',
      items: [
        {
          media: 'projects/omninode/inicio-riesgo-medio',
          alt: {
            es: 'Pantalla de inicio de OmniNode con protección activa y Security Score de 74 sobre 100, riesgo medio, en una red desconocida.',
            en: 'OmniNode home screen with active protection and a Security Score of 74 out of 100, medium risk, on an unknown network.',
          },
          caption: { es: 'Red desconocida: riesgo medio (74/100).', en: 'Unknown network: medium risk (74/100).' },
        },
        {
          media: 'projects/omninode/inicio-riesgo-alto',
          alt: {
            es: 'Pantalla de inicio de OmniNode con Security Score de 45 sobre 100, riesgo alto, en una red abierta sin cifrado seguro.',
            en: 'OmniNode home screen with a Security Score of 45 out of 100, high risk, on an open network without secure encryption.',
          },
          caption: { es: 'Red abierta sin cifrado: riesgo alto (45/100).', en: 'Open network without encryption: high risk (45/100).' },
        },
      ],
    },
    {
      id: 'design',
      label: { es: 'Diseño de interfaz', en: 'Interface design' },
      device: 'phone',
      note: {
        es: 'Pantallas de diseño de alta fidelidad generadas con Google Stitch.',
        en: 'High-fidelity design screens generated with Google Stitch.',
      },
      items: [
        {
          media: 'projects/omninode/diseno-riesgo-critico',
          alt: { es: 'Diseño de la alerta de riesgo crítico con score 12 y vectores comprometidos.', en: 'Design of the critical risk alert with a score of 12 and compromised vectors.' },
          caption: { es: 'Alerta de riesgo crítico.', en: 'Critical risk alert.' },
        },
        {
          media: 'projects/omninode/diseno-actividad',
          alt: { es: 'Diseño del registro de actividad con eventos crítico, informativo y de advertencia.', en: 'Design of the activity log with critical, info and warning events.' },
          caption: { es: 'Registro de eventos de red.', en: 'Network event log.' },
        },
        {
          media: 'projects/omninode/diseno-auditoria-pasiva',
          alt: { es: 'Diseño del modo de auditoría pasiva, que explica por qué el filtrado no está disponible.', en: 'Design of passive audit mode, explaining why filtering is unavailable.' },
          caption: { es: 'Modo de auditoría pasiva.', en: 'Passive audit mode.' },
        },
        {
          media: 'projects/omninode/diseno-red',
          alt: { es: 'Diseño de la vista de información de red con BSSID, cifrado y validación DNS.', en: 'Design of the network information view with BSSID, encryption and DNS validation.' },
          caption: { es: 'Información de la red actual.', en: 'Current network details.' },
        },
        {
          media: 'projects/omninode/diseno-analisis',
          alt: { es: 'Diseño del análisis de seguridad con score 87 y vectores de análisis.', en: 'Design of the security analysis with a score of 87 and analysis vectors.' },
          caption: { es: 'Análisis por vector.', en: 'Per-vector analysis.' },
        },
      ],
    },
  ],

  links: { repo: null, demo: null },
};
