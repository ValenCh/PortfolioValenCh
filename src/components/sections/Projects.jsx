import { useEffect, useRef, useState } from 'react';
import { kinds, projectsSection as copy } from '../../data/portfolioData';
import { projects } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import Cover from '../projects/Cover';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { SHOW_PROJECT_EVENT } from '../../lib/showProject';
import styles from './Projects.module.css';

const total = projects.length;
const pad = (n) => String(n).padStart(2, '0');

/** Posición relativa de cada lámina respecto de la activa: -1, 0, 1 u oculta. */
function offsetOf(i, index) {
  let d = i - index;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

export default function Projects({ onOpenProject }) {
  const { t, language } = useLanguage();
  const [index, setIndex] = useState(0);
  const drag = useRef(null);

  const go = (i) => setIndex((i + total) % total);

  // Otra sección pidió mostrar un proyecto (por ejemplo, uno bloqueado).
  useEffect(() => {
    const onShow = (e) => {
      const i = projects.findIndex((p) => p.slug === e.detail);
      if (i >= 0) setIndex(i);
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  }, []);

  function onKeyDown(e) {
    if (e.target.closest('summary, a, input')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  }

  // Gesto horizontal en táctil: desliza entre proyectos sin bloquear el scroll vertical.
  function onPointerDown(e) {
    if (e.pointerType === 'mouse') return;
    drag.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e) {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(index + (dx < 0 ? 1 : -1));
  }

  const current = projects[index];

  return (
    <section id="proyectos" className={`section ${styles.section}`} aria-labelledby="projects-title">
      <Reveal className={styles.head}>
        <div>
          <span className="section-tag">{t(copy.tag)}</span>
          <h2 id="projects-title" className="section-title">
            {t(copy.title)}
          </h2>
        </div>
        <div className={styles.controls}>
          <span className={styles.counter} aria-hidden="true">
            {pad(index + 1)} / {pad(total)}
          </span>
          <button type="button" className={styles.arrow} aria-label={t(copy.prev)} aria-controls="projects-stage" onClick={() => go(index - 1)}>
            <Icon name="arrowLeft" size={20} />
          </button>
          <button type="button" className={styles.arrow} aria-label={t(copy.next)} aria-controls="projects-stage" onClick={() => go(index + 1)}>
            <Icon name="arrowRight" size={20} />
          </button>
        </div>
      </Reveal>

      <p className="visually-hidden" aria-live="polite">
        {`${t(current.title)} — ${index + 1} ${t(copy.slideOf)} ${total}`}
      </p>

      <Reveal
        id="projects-stage"
        className={styles.stage}
        role="region"
        aria-roledescription={language === 'es' ? 'carrusel' : 'carousel'}
        aria-label={t(copy.carouselLabel)}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {projects.map((p, i) => {
          const offset = offsetOf(i, index);
          const isActive = offset === 0;
          const pos = isActive ? 'active' : offset === 1 ? 'next' : offset === -1 ? 'prev' : 'hidden';
          return (
            <article
              key={p.slug}
              className={`${styles.slide} ${styles[pos]}`}
              aria-roledescription={language === 'es' ? 'diapositiva' : 'slide'}
              aria-label={`${i + 1} / ${total}: ${t(p.title)}`}
              aria-hidden={!isActive}
              onClick={!isActive ? () => go(i) : undefined}
              style={{ '--accent': p.theme.accent }}
            >
              <div className={styles.inner} inert={!isActive}>
              <div className={styles.media}>
                <Cover project={p} interactive={isActive} />
              </div>
              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.kicker}>
                    {p.year} · {t(kinds[p.kind])}
                    {p.team ? ` (${t(p.team).replace(/\D+/g, '')})` : ''}
                  </span>
                  <span className="pill">{t(p.card.badge)}</span>
                </div>
                <h3 className={styles.title}>{t(p.title)}</h3>
                <p className={styles.tagline}>{t(p.tagline)}</p>
                <details className={styles.details}>
                  <summary>
                    <span>{t(p.card.detailLabel)}</span>
                    <Icon name="chevronDown" size={18} />
                  </summary>
                  <p>{t(p.card.detail)}</p>
                </details>
                <ul className={styles.stack} aria-label="Stack">
                  {p.card.stack.map((s) => (
                    <li key={s} className="pill">
                      {s}
                    </li>
                  ))}
                </ul>
                {p.locked ? (
                  <span className={styles.soon}>
                    <Icon name="lock" size={15} /> {t(copy.comingSoon)}
                  </span>
                ) : (
                  <button type="button" className={styles.explore} onClick={() => onOpenProject(p.slug)}>
                    {t(copy.explore)} <Icon name="arrowRight" size={17} />
                  </button>
                )}
              </div>
              </div>
            </article>
          );
        })}
      </Reveal>

      <ul className={styles.picker}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <button type="button" aria-pressed={i === index} aria-controls="projects-stage" onClick={() => go(i)}>
              <span className={styles.pickerDot} style={{ '--accent': p.theme.accent }} aria-hidden="true" />
              {t(p.title)}
              {p.locked && <Icon name="lock" size={13} title={t(copy.comingSoon)} />}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
