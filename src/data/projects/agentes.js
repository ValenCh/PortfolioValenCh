// Fuente: README de github.com/ValenCh/Agentes_ADR (revisado el 2026-12-08) y
// la confirmación del autor (docs/PROFILE_INTERVIEW_NOTES.md, P5): proyecto
// individual para Administración de Sistemas de Información, idea propia,
// desarrollado con asistencia de IA. No fue la entrega final del grupo.
// Imágenes provistas por el autor el 2026-12-10 (ilustración + terminal).

export default {
  slug: 'agentes',
  order: 4,
  year: '2026',
  kind: 'personal',
  title: { es: 'Agente de trading simulado', en: 'Simulated trading agent' },
  theme: { accent: '#8fd19e', glow: 'rgba(143, 209, 158, 0.2)' },

  card: {
    badge: { es: 'Individual · 100 % simulado', en: 'Solo project · fully simulated' },
    detailLabel: { es: 'Detalle técnico', en: 'Technical detail' },
    detail: {
      es: 'Un modelo de lenguaje con herramientas (datos de mercado, indicadores, cartera, riesgo) decide en cada ciclo. La decisión sale con un esquema validado, pasa por un control anti-alucinaciones y por una validación de riesgo en código antes de ejecutarse en un broker simulado.',
      en: 'A language model with tools (market data, indicators, portfolio, risk) decides on every cycle. The decision comes out in a validated schema and goes through an anti-hallucination check and a risk check in code before running on a simulated broker.',
    },
    stack: ['Python', 'LLM APIs', 'AI agents', 'SQLite'],
  },

  tagline: {
    es: 'Un agente con un modelo de lenguaje analiza el mercado BTC/USDT con herramientas y decide comprar, vender o esperar, en un entorno 100 % simulado.',
    en: 'An agent built on a language model analyses the BTC/USDT market with tools and decides to buy, sell or hold, in a fully simulated environment.',
  },
  summary: {
    es: 'Proyecto individual sobre agentes de IA: el agente percibe el mercado con herramientas, razona, decide y actúa con dinero virtual. Todo queda registrado para consultar en el ciclo siguiente.',
    en: 'A solo project on AI agents: the agent observes the market through tools, reasons, decides and acts with virtual money. Everything is logged so it can be reviewed on the next cycle.',
  },
  context: {
    es: 'Propuesta propia para Administración de Sistemas de Información (UTN FRLP, 2026). El grupo terminó presentando otro proyecto.',
    en: 'My own proposal for Information Systems Management (UTN FRLP, 2026). The group ended up presenting a different project.',
  },
  status: { es: 'Terminado.', en: 'Finished.' },
  role: {
    es: 'Proyecto individual: la idea es mía y lo desarrollé con asistencia de IA.',
    en: 'Solo project: the idea is mine and I built it with AI assistance.',
  },
  team: null,

  stack: ['Python', 'LLM APIs', 'Prompting', 'AI agents', 'SQLite', 'Streamlit'],
  stackNote: {
    es: 'Funciona con la API de Gemini y también con Groq, OpenRouter u Ollama (local). Tiene un modo de prueba sin IA para desarrollo y tests.',
    en: 'Works with the Gemini API and also with Groq, OpenRouter or Ollama (local). It has a non-AI test mode for development and tests.',
  },

  problem: {
    es: 'Quería entender qué pasa cuando un modelo de lenguaje toma decisiones con consecuencias, y cómo evitar que un error o una alucinación termine en una acción.',
    en: 'I wanted to understand what happens when a language model makes decisions with consequences, and how to stop a mistake or hallucination from turning into an action.',
  },
  goal: {
    es: 'Un agente que use herramientas para decidir, con la ejecución protegida por código y sin ningún riesgo real: sin dinero real ni claves de ningún exchange.',
    en: 'An agent that uses tools to decide, with execution guarded by code and no real risk: no real money and no exchange keys.',
  },

  features: [
    {
      title: { es: 'Agente con herramientas', en: 'Tool-using agent' },
      text: {
        es: 'Consulta datos de mercado, calcula indicadores, revisa la cartera y el riesgo, y lee su propio historial antes de decidir.',
        en: 'It queries market data, computes indicators, checks the portfolio and risk, and reads its own history before deciding.',
      },
    },
    {
      title: { es: 'Decisión estructurada', en: 'Structured decision' },
      text: {
        es: 'La respuesta del modelo se valida contra un esquema (Pydantic): si no cumple, no se ejecuta.',
        en: 'The model’s answer is validated against a schema (Pydantic): if it does not comply, nothing runs.',
      },
    },
    {
      title: { es: 'Backtest e interfaz', en: 'Backtest and interface' },
      text: {
        es: 'Simulación vela por vela desde la terminal, interfaz web en Streamlit y trazabilidad completa en SQLite.',
        en: 'Candle-by-candle simulation from the terminal, a Streamlit web interface and full traceability in SQLite.',
      },
    },
  ],

  decisions: [
    {
      title: { es: 'IA para decidir, código para todo lo demás', en: 'AI to decide, code for everything else' },
      text: {
        es: 'Los datos, los indicadores, la cartera, el riesgo y la ejecución son código tradicional. La IA solo interpreta, decide y explica.',
        en: 'Data, indicators, portfolio, risk and execution are plain code. The AI only interprets, decides and explains.',
      },
    },
    {
      title: { es: 'La ejecución no tiene red', en: 'Execution has no network access' },
      text: {
        es: 'El módulo que ejecuta las órdenes no importa nada de red, y un test lo verifica: aunque el modelo se equivoque, no puede operar fuera de la simulación.',
        en: 'The module that executes orders imports nothing network-related, and a test checks it: even if the model gets it wrong, it cannot trade outside the simulation.',
      },
    },
    {
      title: { es: 'Gastar pocas llamadas', en: 'Spending few calls' },
      text: {
        es: 'En el modo backtest, un filtro de eventos decide cuándo consultar al modelo (no qué hacer), para no gastar llamadas en cada vela.',
        en: 'In backtest mode, an event filter decides when to consult the model (not what to do), so calls are not spent on every candle.',
      },
    },
  ],

  architecture: {
    caption: {
      es: 'Del dato del mercado a la orden simulada.',
      en: 'From market data to a simulated order.',
    },
    nodes: [
      { id: 'data', label: { es: 'Datos', en: 'Data' }, detail: { es: 'CSV o Binance público', en: 'CSV or public Binance' } },
      { id: 'tools', label: { es: 'Herramientas', en: 'Tools' }, detail: { es: 'mercado, cartera, riesgo', en: 'market, portfolio, risk' } },
      { id: 'agent', label: { es: 'Agente', en: 'Agent' }, detail: 'LLM', main: true },
      { id: 'checks', label: { es: 'Validación', en: 'Validation' }, detail: { es: 'esquema y riesgo', en: 'schema and risk' }, main: true },
      { id: 'broker', label: { es: 'Broker simulado', en: 'Simulated broker' }, detail: { es: 'dinero virtual', en: 'virtual money' } },
      { id: 'db', label: 'SQLite', detail: { es: 'trazabilidad', en: 'traceability' } },
    ],
  },

  cover: {
    layout: 'single',
    media: ['projects/agentes/ilustracion'],
  },

  gallery: [
    {
      id: 'agent',
      label: { es: 'Agente', en: 'Agent' },
      // Las dos imágenes ya traen su propio encuadre (ilustración y ventana
      // de terminal): van en un marco neutro.
      device: 'frame',
      items: [
        {
          media: 'projects/agentes/ilustracion',
          alt: {
            es: 'Ilustración de un cerebro, mitad circuito y mitad orgánico, rodeado por un gráfico de velas en alza sobre fondo oscuro.',
            en: 'Illustration of a brain, half circuit and half organic, surrounded by a rising candlestick chart on a dark background.',
          },
          caption: { es: 'IA que razona sobre el mercado.', en: 'AI reasoning about the market.' },
        },
        {
          media: 'projects/agentes/terminal-ciclo',
          alt: {
            es: 'Terminal con un ciclo completo del agente sobre BTC/USDT en modo virtual: percepción con herramientas, razonamiento del modelo, verificación de datos citados, control de riesgo y orden simulada registrada en SQLite.',
            en: 'Terminal showing a full agent cycle on BTC/USDT in virtual mode: tool-based perception, model reasoning, cited-data check, risk control and a simulated order logged to SQLite.',
          },
          caption: { es: 'Un ciclo del agente en la terminal.', en: 'One agent cycle in the terminal.' },
        },
      ],
    },
  ],

  links: {
    repo: 'https://github.com/ValenCh/Agentes_ADR',
    demo: null,
  },
};
