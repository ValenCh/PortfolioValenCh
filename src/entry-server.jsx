import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { personal } from './data/portfolioData';

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

/** Datos estructurados (schema.org Person) a partir del contenido del sitio. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    url: `${personal.siteUrl}/`,
    description: 'Estudiante de Ingeniería en Sistemas de Información (UTN FRLP) con proyectos de IA aplicada, seguridad y desarrollo web.',
    knowsAbout: ['Inteligencia artificial aplicada', 'APIs de modelos de lenguaje', 'React', 'Ciberseguridad'],
    email: `mailto:${personal.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'La Plata', addressRegion: 'Buenos Aires', addressCountry: 'AR' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica Nacional — Facultad Regional La Plata' },
    sameAs: [personal.github.url, personal.linkedin.url],
  };
}

export const siteUrl = personal.siteUrl;
