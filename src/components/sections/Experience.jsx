import { useRef } from 'react';
import { experience as copy } from '../../data/portfolioData';
import { getProject } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SpotlightCard from '../ui/SpotlightCard';
import { warmSpotlight } from '../ui/spotlight';
import styles from './Experience.module.css';

export default function Experience({ onOpenProject }) {
  const { t } = useLanguage();
  const timeline = useRef(null);

  // La línea se llena de ámbar a medida que se recorre la trayectoria.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '[data-fill]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: timeline.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
        },
      );
      gsap.utils.toArray('[data-dot]').forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.4 },
          { scale: 1, duration: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: dot, start: 'top 72%', toggleActions: 'play none none reverse' } },
        );
      });
    },
    { scope: timeline },
  );

  return (
    <section id="experiencia" className="section" aria-labelledby="experience-title">
      <Reveal className={styles.head}>
        <span className="section-tag">{t(copy.tag)}</span>
        <h2 id="experience-title" className="section-title">
          {t(copy.title)}
        </h2>
      </Reveal>

      <div className={styles.grid}>
        <div ref={timeline} className={styles.timeline}>
          <span className={styles.rail} aria-hidden="true">
            <span className={styles.fill} data-fill="" />
          </span>
          <ol className={styles.list}>
          {copy.items.map((item) => {
            const project = item.project ? getProject(item.project) : null;
            return (
              <Reveal as="li" key={item.id} className={styles.item}>
                <span className={`${styles.dot} ${item.current ? styles.current : ''}`} data-dot="" aria-hidden="true" />
                <span className={styles.period}>{t(item.period)}</span>
                <h3 className={styles.role}>{t(item.role)}</h3>
                <p className={styles.org}>{t(item.org)}</p>
                <p className={styles.text}>{t(item.text)}</p>
                <div className={styles.tags}>
                  {t(item.tags).map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                  {project && (
                    <button type="button" className={styles.link} onClick={() => onOpenProject(project.slug)}>
                      {t(copy.viewProject)} {t(project.title)}{' '}
                      <Icon name={project.locked ? 'lock' : 'arrowRight'} size={14} />
                    </button>
                  )}
                </div>
              </Reveal>
            );
          })}
          </ol>
        </div>

        <aside className={styles.aside}>
          <Reveal>
          <SpotlightCard {...warmSpotlight} className={styles.now}>
            <h3 className={styles.nowTitle}>
              <span className={styles.pulse} aria-hidden="true" />
              {t(copy.now.title)}
            </h3>
            <ul className={styles.nowList}>
              {copy.now.items.map((it) => (
                <li key={it.es}>{t(it)}</li>
              ))}
            </ul>
            <p className={styles.nowLabel}>{t(copy.now.interestsLabel)}</p>
            <ul className={styles.interests}>
              {t(copy.now.interests).map((i) => (
                <li key={i} className="pill">
                  {i}
                </li>
              ))}
            </ul>
            <p className={styles.nowLabel}>{t(copy.now.languagesLabel)}</p>
            <ul className={styles.langs}>
              {t(copy.now.languages).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
