// Fuente: README, docs/AI-DECISIONS.md y docs/TEAM_CHART.md del repositorio
// github.com/ValentinaPertile/qubitor (revisado el 2026-12-08), más la
// confirmación del autor en la entrevista de perfil (docs/PROFILE_INTERVIEW_NOTES.md).
// El autor fue responsable del Módulo E: integración con GitHub, triage con IA
// y webhook. No se nombra a los demás integrantes (pedido del autor).
// Las capturas (escritorio y móvil, modo demo) las aportó el autor el 2026-12-21.

export default {
  slug: 'qubitor',
  order: 3,
  year: '2026',
  kind: 'team',
  title: 'Qubitor',
  theme: { accent: '#7fa6ff', glow: 'rgba(127, 166, 255, 0.22)' },

  card: {
    badge: { es: 'Publicado · equipo de 5', en: 'Live · team of 5' },
    detailLabel: { es: 'Detalle técnico (mi módulo)', en: 'Technical detail (my module)' },
    detail: {
      es: 'Integración con GitHub y triage de hallazgos con Gemini: salida estructurada, secretos enmascarados antes de enviarlos, límites por código para que la IA no pueda ocultar hallazgos y escaneo en cada push con webhooks firmados con HMAC.',
      en: 'GitHub integration and Gemini-based finding triage: structured output, secrets masked before sending, limits in code so the AI cannot hide findings, and a scan on every push through HMAC-signed webhooks.',
    },
    stack: ['Python', 'LLM APIs', 'React', 'TypeScript', 'Docker'],
  },

  tagline: {
    es: 'Plataforma de auditoría de seguridad para repositorios de GitHub: cinco motores de análisis y un triage de hallazgos con IA.',
    en: 'A security auditing platform for GitHub repositories: five analysis engines and AI-assisted triage of findings.',
  },
  summary: {
    es: 'Conectás un repositorio de GitHub y Qubitor lo analiza en busca de código inseguro, dependencias vulnerables, secretos expuestos, criptografía débil (también frente a computadoras cuánticas) y configuraciones riesgosas. Prioriza los hallazgos con IA y devuelve un puntaje de riesgo y un reporte con la remediación.',
    en: 'You connect a GitHub repository and Qubitor scans it for insecure code, vulnerable dependencies, exposed secrets, weak cryptography (including against quantum computers) and risky configuration. It prioritises findings with AI and returns a risk score and a report with remediation steps.',
  },
  context: {
    es: 'Trabajo práctico integrador de Desarrollo de Software Cloud (UTN FRLP, 2026), en un equipo de 5 integrantes con un módulo a cargo de cada uno.',
    en: 'Capstone project for Cloud Software Development (UTN FRLP, 2026), built by a team of 5 with one module per member.',
  },
  status: { es: 'Publicado.', en: 'Live.' },
  role: {
    es: 'Responsable del módulo de integración con GitHub, triage con IA y webhooks; también de las correcciones de la auditoría final. Implementado con asistencia de IA, con cada decisión registrada junto a su validación.',
    en: 'Owner of the GitHub integration, AI triage and webhook module, and of the fixes from the final audit. Built with AI assistance, with every decision logged alongside its validation.',
  },
  team: { es: 'Equipo de 5', en: 'Team of 5' },

  stack: ['Python', 'FastAPI', 'LLM APIs', 'Prompting', 'React', 'TypeScript', 'SQL', 'Docker', 'Git / GitHub'],
  stackNote: {
    es: 'Stack de todo el proyecto. Mi módulo usa Python (FastAPI), la API de Gemini, React con TypeScript y Cloudflare Workers.',
    en: 'Stack of the whole project. My module uses Python (FastAPI), the Gemini API, React with TypeScript and Cloudflare Workers.',
  },

  problem: {
    es: 'Los analizadores de seguridad devuelven listas largas de hallazgos crudos, con falsos positivos y sin contexto. Una persona sin experiencia en seguridad no sabe por dónde empezar ni cómo corregirlos.',
    en: 'Security scanners return long lists of raw findings, with false positives and no context. Someone without a security background does not know where to start or how to fix them.',
  },
  goal: {
    es: 'Auditar un repositorio en cada cambio y convertir los hallazgos en una lista priorizada, con explicación y pasos de remediación, sin que la IA pueda alterar el resultado de los motores.',
    en: 'Audit a repository on every change and turn findings into a prioritised list with explanations and remediation steps, without letting the AI alter what the engines found.',
  },

  features: [
    {
      title: { es: 'Conectar un repositorio', en: 'Connecting a repository' },
      text: {
        es: 'El usuario elige uno de sus repositorios de GitHub (también privados) y lanza el primer escaneo. El código se clona en un directorio temporal con límite de tamaño y se borra al terminar.',
        en: 'Users pick one of their GitHub repositories (private ones too) and start the first scan. The code is cloned into a size-limited temporary directory and deleted afterwards.',
      },
    },
    {
      title: { es: 'Triage con IA', en: 'AI triage' },
      text: {
        es: 'Gemini recibe los hallazgos en lotes y responde con un esquema fijo: posible falso positivo, severidad ajustada, explicación y remediación. Los secretos se enmascaran antes de enviarse.',
        en: 'Gemini receives findings in batches and answers in a fixed schema: possible false positive, adjusted severity, explanation and remediation. Secrets are masked before being sent.',
      },
    },
    {
      title: { es: 'Resumen ejecutivo', en: 'Executive summary' },
      text: {
        es: 'Al final de cada escaneo, un párrafo en lenguaje de negocio con los tres riesgos principales, arriba del panel.',
        en: 'At the end of each scan, a plain-language paragraph with the top three risks, shown above the dashboard.',
      },
    },
    {
      title: { es: 'Escaneo en cada push', en: 'A scan on every push' },
      text: {
        es: 'Un Cloudflare Worker recibe los webhooks de GitHub, verifica la firma HMAC y encola el escaneo, sin un servidor propio para eso.',
        en: 'A Cloudflare Worker receives GitHub webhooks, verifies the HMAC signature and queues the scan, with no dedicated server.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'La IA sugiere, el código decide', en: 'The AI suggests, the code decides' },
      text: {
        es: 'Un comentario malicioso en el repositorio escaneado podría pedirle a la IA que descarte sus propios hallazgos (prompt injection). Por eso la IA solo sugiere falsos positivos, mueve la severidad como máximo un nivel y nunca toca secretos, dependencias ni hallazgos críticos.',
        en: 'A malicious comment in the scanned repository could ask the AI to dismiss its own findings (prompt injection). So the AI can only suggest false positives, move severity by one level at most, and never touches secrets, dependencies or critical findings.',
      },
    },
    {
      title: { es: 'Nada sensible sale del sistema', en: 'Nothing sensitive leaves the system' },
      text: {
        es: 'Antes de enviar un hallazgo a la IA se enmascaran los secretos y se recorta el fragmento de código. Nunca se envían archivos completos.',
        en: 'Before a finding goes to the AI, secrets are masked and the code snippet is trimmed. Whole files are never sent.',
      },
    },
    {
      title: { es: 'Que la IA nunca frene un escaneo', en: 'The AI never blocks a scan' },
      text: {
        es: 'Si se agota la cuota de la API o el modelo falla, el escaneo termina igual: hay caché por contenido y un resumen heurístico de respaldo.',
        en: 'If the API quota runs out or the model fails, the scan still completes: there is a content-based cache and a heuristic fallback summary.',
      },
    },
  ],

  architecture: {
    caption: {
      es: 'El recorrido de un escaneo, de GitHub al reporte. Mi módulo cubre la entrada desde GitHub y el triage con IA.',
      en: 'A scan from GitHub to the report. My module covers the GitHub entry point and the AI triage.',
    },
    nodes: [
      { id: 'github', label: 'GitHub', detail: { es: 'repos y webhooks', en: 'repos and webhooks' }, main: true },
      { id: 'api', label: 'API FastAPI', detail: { es: 'cola de escaneos', en: 'scan queue' } },
      { id: 'engines', label: { es: 'Motores', en: 'Engines' }, detail: { es: 'SAST, SCA, secretos, cripto', en: 'SAST, SCA, secrets, crypto' } },
      { id: 'ai', label: { es: 'Triage con IA', en: 'AI triage' }, detail: 'Gemini', main: true },
      { id: 'db', label: 'Postgres', detail: { es: 'hallazgos', en: 'findings' } },
      { id: 'report', label: { es: 'Reporte', en: 'Report' }, detail: { es: 'puntaje A–F y PDF', en: 'A–F score and PDF' } },
    ],
  },

  cover: {
    layout: 'browser-phone',
    media: ['projects/qubitor/dashboard-escritorio', 'projects/qubitor/resultado-movil'],
  },

  gallery: [
    {
      id: 'dashboard',
      label: { es: 'Dashboard', en: 'Dashboard' },
      device: 'browser',
      items: [
        {
          media: 'projects/qubitor/dashboard-escritorio',
          alt: {
            es: 'Dashboard general de Qubitor en modo demo: resultado de la auditoría con nota A y Risk Score de 100 sobre 100, penalización por severidad, abiertos por motor y vistas por área.',
            en: 'Qubitor general dashboard in demo mode: audit result with grade A and a Risk Score of 100 out of 100, penalty by severity, open findings by engine and views by area.',
          },
          caption: { es: 'Dashboard general en escritorio.', en: 'General dashboard on desktop.' },
        },
      ],
    },
    {
      id: 'mobile',
      label: { es: 'Móvil', en: 'Mobile' },
      device: 'phone',
      items: [
        {
          media: 'projects/qubitor/resultado-movil',
          alt: {
            es: 'Resultado de una auditoría de Qubitor en un teléfono: nota A, Risk Score de 100 sobre 100 y escala de notas de A a F.',
            en: 'A Qubitor audit result on a phone: grade A, a Risk Score of 100 out of 100 and the A to F grading scale.',
          },
          caption: { es: 'Resultado de una auditoría en móvil.', en: 'An audit result on mobile.' },
        },
      ],
    },
  ],

  links: {
    repo: 'https://github.com/ValentinaPertile/qubitor',
    demo: 'https://qubitor.scanner-app.workers.dev',
  },
};
