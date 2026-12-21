// Íconos de línea propios (24×24, trazo 1.7). Reemplazan a la fuente
// Material Symbols del diseño: así no se descarga una fuente entera.
const paths = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  // Órbita de "Sobre mí"
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  school: (
    <>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c2.5 2 9.5 2 12 0v-5M22 9v6" />
    </>
  ),
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3c.7 4.4 1.6 5.3 6 6-4.4.7-5.3 1.6-6 6-.7-4.4-1.6-5.3-6-6 4.4-.7 5.3-1.6 6-6z" />
      <path d="M18.5 15.5c.3 1.8.7 2.2 2.5 2.5-1.8.3-2.2.7-2.5 2.5-.3-1.8-.7-2.2-2.5-2.5 1.8-.3 2.2-.7 2.5-2.5z" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  // Árbol de habilidades
  react: (
    <>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </>
  ),
  html: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />,
  sass: (
    <>
      <path d="M7 16c2.5 2 6.5 1.5 8.5-.5 1.5-1.5 1-3.5-1.5-4.2-2.5-.7-4-2-3.5-4 .5-2 3-3 5.5-2.3" />
      <circle cx="7" cy="16" r="1.5" fill="currentColor" />
    </>
  ),
  git: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="9" r="2.2" />
      <path d="M6 8.2v7.6M6 15c0-4 12-1 12-3.8" />
    </>
  ),
  vscode: (
    <>
      <path d="M16 3l5 2.5v13L16 21l-11-9 11-9z" />
      <path d="M5 17l11-9" />
    </>
  ),
  figma: (
    <>
      <circle cx="14.5" cy="12" r="2.5" />
      <path d="M9.5 4.5h5a2.5 2.5 0 0 1 0 5h-5a2.5 2.5 0 0 1 0-5zM9.5 9.5H12v5H9.5a2.5 2.5 0 0 1 0-5zM9.5 14.5H12V17a2.5 2.5 0 1 1-2.5-2.5z" />
    </>
  ),
  docker: (
    <>
      <path d="M4 10h4v4H4zM9 10h4v4H9zM14 10h4v4h-4zM9 5h4v4H9z" />
      <path d="M2 15h18c0 3-3 5-9 5s-9-2-9-5z" />
    </>
  ),
  terminal: <path d="M5 8l5 4-5 4M12 16h7" />,
  cloud: <path d="M6 18h12a4 4 0 0 0 0-8h-.5A5.5 5.5 0 0 0 7 9.5 3.5 3.5 0 0 0 6 18z" />,
};

// Íconos de texto (lenguajes sin un trazo reconocible).
const text = { js: 'JS', ts: 'TS', py: 'PY', java: 'JV', node: 'NJ', c: 'C', sql: 'SQL', laravel: 'LV' };

export default function Icon({ name, size = 18, className, title }) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  if (text[name]) {
    return (
      <span className={className} {...a11y} style={{ fontFamily: 'var(--font-label)', fontSize: size * 0.62, fontWeight: 700, lineHeight: 1 }}>
        {text[name]}
      </span>
    );
  }
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...a11y}
    >
      {paths[name] ?? null}
    </svg>
  );
}
