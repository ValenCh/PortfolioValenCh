// Fuente: Proyectos/Remiseria — "Análisis y Diseño de Sistema v0.1" (PDF),
// "Informe FODA" (PDF) y prototipos de interfaz (code.html + screen.png).
// IMPORTANTE (Proyectos/Remiseria/Importante.txt): el proyecto tiene fin
// comercial; no se menciona el nombre de la empresa. Las capturas se
// regeneraron desde los HTML con la marca neutralizada.

export default {
  slug: 'remiseria',
  order: 2,
  year: '2026',
  // En desarrollo: se muestra con candado y sin caso de estudio.
  locked: true,
  kind: 'team',
  title: { es: 'App de remisería', en: 'Car service dispatch app' },
  theme: { accent: '#ff6b5e', glow: 'rgba(255, 107, 94, 0.2)' },

  card: {
    badge: { es: 'Diseño v0.1 + prototipos', en: 'Design v0.1 + prototypes' },
    detailLabel: { es: 'Detalle técnico (UTN FRLP)', en: 'Technical detail (UTN FRLP)' },
    detail: {
      es: 'Tres interfaces (pasajero, conductor y administración). Asignación por cercanía con consultas espaciales de MySQL (ST_Distance_Sphere, índices R-Tree).',
      en: 'Three interfaces (passenger, driver and admin). Proximity dispatch with MySQL spatial queries (ST_Distance_Sphere, R-Tree indexes).',
    },
    stack: ['React Native', 'React', 'Laravel', 'MySQL'],
  },

  tagline: {
    es: 'Un sistema propio para que una remisería gestione pedidos, tarifas y seguimiento GPS sin depender de plataformas de terceros.',
    en: 'An in-house system for a car service company to manage ride requests, fares and GPS tracking without relying on third-party platforms.',
  },
  summary: {
    es: 'Proyecto académico en equipo: análisis y diseño de un sistema con app para pasajeros, app para conductores y panel de administración. Incluye casos de uso por módulo, modelo de datos, elección de arquitectura y prototipos de interfaz.',
    en: 'Academic team project: analysis and design of a system with a passenger app, a driver app and an admin panel. It includes use cases per module, the data model, architecture choices and interface prototypes.',
  },
  context: {
    es: 'Proyecto académico de la carrera de Ingeniería en Sistemas de Información (UTN FRLP), con un caso real como cliente.',
    en: 'Academic project for the Information Systems Engineering degree (UTN FRLP), with a real business as the client case.',
  },
  status: {
    es: 'Etapa de análisis y diseño (versión 0.1) con prototipos de interfaz de alta fidelidad.',
    en: 'Analysis and design stage (version 0.1) with high-fidelity interface prototypes.',
  },
  // PENDIENTE: detallar qué partes hizo Valentino dentro del equipo.
  role: null,
  team: { es: 'Equipo de 5 integrantes', en: 'Team of 5' },

  stack: ['React Native', 'React', 'Laravel', 'MySQL', 'NGINX', 'Docker', 'Linux'],
  stackNote: {
    es: 'Tecnologías elegidas y justificadas en el documento de diseño; la implementación todavía no comenzó.',
    en: 'Technologies chosen and justified in the design document; implementation has not started yet.',
  },

  problem: {
    es: 'La empresa recibe viajes por teléfono, WhatsApp, IVR y aplicación, y depende de una plataforma de terceros que cobra comisiones y le quita control sobre su propia operación. Necesita unificar la gestión de viajes, calcular tarifas automáticamente y seguir cada viaje por GPS en tiempo real.',
    en: 'The company takes rides by phone, WhatsApp, IVR and app, and depends on a third-party platform that charges commissions and takes control of its own operation away. It needs to unify ride management, calculate fares automatically and track every ride by GPS in real time.',
  },
  goal: {
    es: 'Definir un sistema propio en la nube, con roles claros (cliente, conductor y administrador), que cubra desde la cotización y la asignación del viaje hasta el cobro y los reportes.',
    en: 'Define an in-house cloud system with clear roles (passenger, driver and administrator) that covers everything from quoting and dispatch to payment and reporting.',
  },

  features: [
    {
      title: { es: 'Pedido y reserva de viajes', en: 'Ride requests and bookings' },
      text: {
        es: 'El pasajero ingresa origen y destino, ve el costo estimado, elige el medio de pago y confirma; también puede programar una reserva para más adelante.',
        en: 'Passengers enter pickup and destination, see the estimated fare, choose a payment method and confirm; they can also book a ride for later.',
      },
    },
    {
      title: { es: 'Asignación por cercanía', en: 'Proximity-based dispatch' },
      text: {
        es: 'El backend busca el conductor libre más cercano con consultas espaciales de MySQL (ST_Distance_Sphere, índices R-Tree).',
        en: 'The backend finds the closest free driver using MySQL spatial queries (ST_Distance_Sphere, R-Tree indexes).',
      },
    },
    {
      title: { es: 'Seguimiento y chat en tiempo real', en: 'Live tracking and chat' },
      text: {
        es: 'Mapa con la ubicación del conductor, datos del vehículo para identificarlo y chat entre pasajero y conductor durante el viaje.',
        en: 'A map with the driver’s position, vehicle details to recognise it and a passenger–driver chat during the ride.',
      },
    },
    {
      title: { es: 'Panel de administración', en: 'Admin panel' },
      text: {
        es: 'Alta, baja lógica y edición de conductores con su vehículo, carga manual de viajes telefónicos, gestión de tarifas (base y por kilómetro) y reportes filtrables por período, conductor y estado.',
        en: 'Create, soft-delete and edit drivers with their vehicle, manually log phone rides, manage fares (base and per kilometre) and filter reports by period, driver and status.',
      },
    },
    {
      title: { es: 'Cobro y comprobantes', en: 'Payments and receipts' },
      text: {
        es: 'Registro del pago al finalizar el viaje con varios medios (efectivo, QR, tarjeta, cuenta corriente) y descarga del comprobante.',
        en: 'Payment recorded at the end of each ride with several methods (cash, QR, card, corporate account) and a downloadable receipt.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'Una base de código para dos apps móviles', en: 'One codebase for two mobile apps' },
      text: {
        es: 'React Native compila a Android e iOS desde un solo repositorio, y da acceso eficiente al GPS para enviar coordenadas en segundo plano. El requisito fijado es que el mapa se actualice en menos de 4 segundos.',
        en: 'React Native compiles to Android and iOS from one repository and gives efficient GPS access to send coordinates in the background. The requirement set is a map refresh under 4 seconds.',
      },
    },
    {
      title: { es: 'Trabajo pesado fuera de la petición', en: 'Heavy work off the request path' },
      text: {
        es: 'El despacho por prioridades y la emisión de facturas van a colas asíncronas de Laravel, para responder fluido con al menos 200 conductores conectados (requisito no funcional del diseño).',
        en: 'Priority dispatch and invoicing go to Laravel async queues, to stay responsive with at least 200 connected drivers (a non-functional requirement of the design).',
      },
    },
    {
      title: { es: 'Integridad de los cobros', en: 'Payment integrity' },
      text: {
        es: 'MySQL con InnoDB garantiza transacciones ACID al registrar cobros concurrentes por distintos canales, evitando asientos duplicados.',
        en: 'MySQL with InnoDB guarantees ACID transactions when recording concurrent payments across channels, avoiding duplicated entries.',
      },
    },
    {
      title: { es: 'Bajas lógicas', en: 'Soft deletes' },
      text: {
        es: 'Eliminar un conductor cambia su estado en lugar de borrarlo, para conservar el historial; y no se permite si tiene un viaje activo o reservas asignadas.',
        en: "Removing a driver changes their status instead of deleting it, to keep history; and it isn't allowed while they have an active ride or bookings.",
      },
    },
  ],

  architecture: {
    caption: {
      es: 'Arquitectura propuesta: tres clientes contra una API única detrás de un proxy inverso.',
      en: 'Proposed architecture: three clients talking to a single API behind a reverse proxy.',
    },
    cols: 4,
    rows: 3,
    nodes: [
      { id: 'pax', x: 0, y: 0, label: { es: 'App pasajero', en: 'Passenger app' }, detail: 'React Native' },
      { id: 'drv', x: 0, y: 1, label: { es: 'App conductor', en: 'Driver app' }, detail: 'React Native' },
      { id: 'adm', x: 0, y: 2, label: { es: 'Panel admin', en: 'Admin panel' }, detail: 'React SPA' },
      { id: 'nginx', x: 1, y: 1, label: 'NGINX', detail: { es: 'proxy y TLS', en: 'proxy and TLS' } },
      { id: 'api', x: 2, y: 1, label: 'API REST', detail: 'Laravel', main: true },
      { id: 'queue', x: 2, y: 0, label: { es: 'Colas', en: 'Queues' }, detail: { es: 'despacho, facturas', en: 'dispatch, invoices' } },
      { id: 'ws', x: 2, y: 2, label: 'WebSockets', detail: { es: 'alertas en vivo', en: 'live alerts' } },
      { id: 'db', x: 3, y: 1, label: 'MySQL', detail: { es: 'InnoDB + espacial', en: 'InnoDB + spatial' }, main: true },
      { id: 'vps', x: 3, y: 2, label: 'VPS', detail: 'Ubuntu + Docker' },
    ],
    edges: [
      { from: 'pax', to: 'nginx' },
      { from: 'drv', to: 'nginx' },
      { from: 'adm', to: 'nginx' },
      { from: 'nginx', to: 'api' },
      { from: 'api', to: 'queue' },
      { from: 'api', to: 'db' },
      { from: 'api', to: 'ws' },
      { from: 'ws', to: 'adm', dashed: true },
      { from: 'db', to: 'vps', dashed: true },
    ],
  },

  cover: {
    layout: 'browser-phone',
    media: ['projects/remiseria/admin-panel', 'projects/remiseria/pasajero-seguimiento'],
  },

  gallery: [
    {
      id: 'passenger',
      label: { es: 'App pasajero', en: 'Passenger app' },
      device: 'phone',
      items: [
        { media: 'projects/remiseria/pasajero-solicitar', alt: { es: 'Pantalla para pedir un viaje con origen y destino.', en: 'Screen to request a ride with pickup and destination.' }, caption: { es: 'Pedir un viaje.', en: 'Request a ride.' } },
        { media: 'projects/remiseria/pasajero-confirmar', alt: { es: 'Confirmación del viaje con costo estimado y medio de pago.', en: 'Ride confirmation with estimated fare and payment method.' }, caption: { es: 'Confirmar costo y pago.', en: 'Confirm fare and payment.' } },
        { media: 'projects/remiseria/pasajero-seguimiento', alt: { es: 'Mapa con el conductor en camino, sus datos y el vehículo asignado.', en: 'Map with the driver on the way, their details and the assigned vehicle.' }, caption: { es: 'Seguimiento del conductor.', en: 'Tracking the driver.' } },
        { media: 'projects/remiseria/pasajero-chat', alt: { es: 'Chat entre pasajero y conductor.', en: 'Chat between passenger and driver.' }, caption: { es: 'Chat con el conductor.', en: 'Chat with the driver.' } },
        { media: 'projects/remiseria/pasajero-calificar', alt: { es: 'Pantalla para calificar el viaje al finalizar.', en: 'Screen to rate the ride when it ends.' }, caption: { es: 'Calificar el viaje.', en: 'Rate the ride.' } },
      ],
    },
    {
      id: 'driver',
      label: { es: 'App conductor', en: 'Driver app' },
      device: 'phone',
      items: [
        { media: 'projects/remiseria/conductor-tablero', alt: { es: 'Tablero del conductor con botón para conectarse y resumen del día.', en: 'Driver dashboard with a button to go online and a daily summary.' }, caption: { es: 'Tablero y conexión.', en: 'Dashboard and going online.' } },
        { media: 'projects/remiseria/conductor-notificacion', alt: { es: 'Notificación de un nuevo viaje para aceptar.', en: 'Notification of a new ride to accept.' }, caption: { es: 'Nuevo viaje asignado.', en: 'New ride assigned.' } },
        { media: 'projects/remiseria/conductor-en-curso', alt: { es: 'Viaje en curso con la ruta hacia el destino.', en: 'Ride in progress with the route to the destination.' }, caption: { es: 'Viaje en curso.', en: 'Ride in progress.' } },
        { media: 'projects/remiseria/conductor-cobro', alt: { es: 'Cierre del viaje y registro del cobro.', en: 'Closing the ride and recording the payment.' }, caption: { es: 'Cobro al finalizar.', en: 'Payment at the end.' } },
      ],
    },
    {
      id: 'admin',
      label: { es: 'Panel de administración', en: 'Admin panel' },
      device: 'browser',
      items: [
        { media: 'projects/remiseria/admin-panel', alt: { es: 'Panel de control con métricas del día, mapa operativo y últimas solicitudes (datos de ejemplo).', en: 'Control panel with daily metrics, operations map and latest requests (sample data).' }, caption: { es: 'Panel de control (datos de ejemplo).', en: 'Control panel (sample data).' } },
        { media: 'projects/remiseria/admin-carga-manual', alt: { es: 'Formulario de carga manual de un viaje telefónico.', en: 'Form to manually log a phone ride.' }, caption: { es: 'Carga manual de viajes.', en: 'Manual ride entry.' } },
        { media: 'projects/remiseria/admin-conductores', alt: { es: 'Listado y gestión de conductores.', en: 'Driver list and management.' }, caption: { es: 'Gestión de conductores.', en: 'Driver management.' } },
        { media: 'projects/remiseria/admin-tarifas', alt: { es: 'Configuración de tarifas base y por kilómetro.', en: 'Base and per-kilometre fare settings.' }, caption: { es: 'Gestión de tarifas.', en: 'Fare management.' } },
        { media: 'projects/remiseria/admin-reportes', alt: { es: 'Reportes estadísticos con filtros por período.', en: 'Statistical reports filtered by period.' }, caption: { es: 'Reportes.', en: 'Reports.' } },
      ],
    },
  ],

  links: { repo: null, demo: null },
};
