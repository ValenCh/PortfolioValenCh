import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { projectsSection, skills as copy, tiers } from '../../data/portfolioData';
import { projectsUsing } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { useViewportFit } from '../../hooks/useViewportFit';
import { gsap, useGSAP, prefersReducedMotion, scrollByOffset } from '../../lib/motion';
import { layoutConstellations } from '../skills/constellation';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import Reveal from '../ui/Reveal';
import styles from './Skills.module.css';

const branches = copy.branches;
const all = branches.flatMap((b, bi) => b.skills.map((s) => ({ ...s, branch: bi })));
const pad = (n) => String(n).padStart(2, '0');
const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

// Composición: components/skills/constellation.js (sin posiciones a mano).
const DEFAULT_W = 736; // ancho del prerender: el cliente recalcula al medir
// Puentes punteados entre categorías (se omiten si falta alguna tecnología).
const BRIDGES = [
  ['JavaScript', 'Node.js'],
  ['Python', 'SQL'],
];
const layoutMap = (w) => layoutConstellations(branches, w, BRIDGES);

const neighborsOf = (edges, name) =>
  new Set(edges.flatMap((e) => (e.a === name ? [e.b] : e.b === name ? [e.a] : [])).concat(name ? [name] : []));

/** Trazo orgánico entre dos puntos (px), recortado para no tocar las estrellas. */
function curve(edge, lay, reverse = false) {
  const anchor = (key) => (key.startsWith('hub:') ? lay.hubs[key.slice(4)] : lay.stars[key]);
  const f = (n) => n.toFixed(1);
  const [ax, ay] = anchor(edge.a);
  const [bx, by] = anchor(edge.b);
  const len = Math.hypot(bx - ax, by - ay) || 1;
  const ux = (bx - ax) / len;
  const uy = (by - ay) / len;
  const gap = 13;
  let p1 = [ax + ux * gap, ay + uy * gap];
  let p2 = [bx - ux * gap, by - uy * gap];
  const bend = (edge.bridge ? 0.18 : 0.07) * (edge.i % 2 ? 1 : -1) * len;
  const c = [(p1[0] + p2[0]) / 2 - uy * bend, (p1[1] + p2[1]) / 2 + ux * bend];
  if (reverse) [p1, p2] = [p2, p1];
  return `M ${f(p1[0])} ${f(p1[1])} Q ${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`;
}

function Star({ tier, halo = false }) {
  return (
    <span className={`${styles.star} ${styles[`star_${tier}`]}`} data-star="" aria-hidden="true">
      <i className={styles.core} />
      {halo && <i className={styles.halo} data-halo="" />}
    </span>
  );
}

/** Ficha editorial de la tecnología activa (columna en escritorio, desplegable en móvil). */
function Detail({ skill, onOpenProject, compact = false, onStep }) {
  const { t } = useLanguage();
  const related = projectsUsing(skill.name);
  const index = all.findIndex((s) => s.name === skill.name);

  return (
    <div className={`${styles.detail} ${compact ? styles.detailCompact : ''}`} data-detail="">
      {!compact && (
        <>
          <div className={styles.dTop} data-detail-item="">
            <span className={styles.dKicker}>
              {pad(skill.branch + 1)} — {t(branches[skill.branch].title)}
            </span>
            <span className={styles.dNav}>
              <span className={styles.dCount}>
                {pad(index + 1)}
                <span> / {pad(all.length)}</span>
              </span>
              <button type="button" onClick={() => onStep(-1)} aria-label={t(copy.prev)}>
                <Icon name="chevronLeft" size={15} />
              </button>
              <button type="button" onClick={() => onStep(1)} aria-label={t(copy.next)}>
                <Icon name="chevronRight" size={15} />
              </button>
            </span>
          </div>
          <div className={styles.dHead} data-detail-item="">
            <h3 id="skill-name" className={styles.dName}>
              {skill.name}
            </h3>
            <span className={`${styles.dTier} ${styles[`dTier_${skill.tier}`]}`}>
              <Star tier={skill.tier} />
              {t(tiers[skill.tier])}
            </span>
          </div>
        </>
      )}

      <div className={styles.dBlock} data-detail-item="">
        <span className={styles.dLabel}>{t(copy.whatIs)}</span>
        <p className={styles.dDesc}>{t(skill.desc)}</p>
      </div>
      <div className={styles.dBlock} data-detail-item="">
        <span className={styles.dLabel}>{t(copy.whatFor)}</span>
        <p className={styles.dUse}>{t(skill.use)}</p>
      </div>
      <div className={styles.dBlock} data-detail-item="">
        <span className={styles.dLabel}>
          {t(copy.appearsIn)}
          {related.length > 0 && <span className={styles.dLabelCount}>{pad(related.length)}</span>}
        </span>
        {related.length ? (
          <ul className={styles.related}>
            {related.map((p) => (
              <li key={p.slug}>
                <button type="button" className={p.locked ? styles.relLocked : ''} onClick={() => onOpenProject(p.slug)}>
                  <Picture id={p.cover.media[0]} alt="" sizes="72px" className={styles.thumb} />
                  <span className={styles.relText}>
                    <span className={styles.relName}>{t(p.title)}</span>
                    <span className={styles.relMeta}>
                      {p.year}
                      <span className={styles.relAction}>
                        {p.locked ? (
                          <>
                            <Icon name="lock" size={12} /> {t(projectsSection.comingSoon)}
                          </>
                        ) : (
                          <>
                            {t(copy.open)} <Icon name="arrowRight" size={13} />
                          </>
                        )}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.none}>{t(copy.noProjects)}</p>
        )}
      </div>
    </div>
  );
}

export default function Skills({ onOpenProject }) {
  const { t } = useLanguage();
  const { playClick } = useSoundEffects();
  const [activeName, setActiveName] = useState('React');
  const [hovered, setHovered] = useState(null);
  const [mapW, setMapW] = useState(0);
  const section = useRef(null);
  const map = useRef(null);
  const aside = useRef(null);
  const lastByBranch = useRef({});
  const firstSelect = useRef(true);

  const active = all.find((s) => s.name === activeName);
    const ready = mapW > 0;
  const lay = useMemo(() => layoutMap(mapW || DEFAULT_W), [mapW]);
  const lit = hovered ? neighborsOf(lay.edges, hovered) : null;

  // --sticky-top: la ficha se pega debajo del borde real de la barra fija.
  useViewportFit(section, `.${styles.head}`);

  // El mapa se dibuja en px reales a partir de su ancho: las curvas no se
  // deforman y el alto sale de la cantidad de categorías y tecnologías.
  useIsoLayoutEffect(() => {
    const el = map.current;
    const measure = () => setMapW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // La ficha se pega debajo de la barra. Si es más alta que la ventana
  // (pantallas bajas, muchos proyectos), deja de ser sticky: acompaña el
  // scroll de la página en vez de quedar recortada abajo.
  useEffect(() => {
    const el = aside.current;
    const check = () => {
      // Ideal: --sticky-top (borde de la barra + aire). Si no entra, se pega
      // con menos aire (nunca por debajo de la barra); si tampoco, deja de pegarse.
      const top = parseFloat(getComputedStyle(section.current).getPropertyValue('--sticky-top')) || 100;
      const fit = window.innerHeight - el.offsetHeight - 16;
      el.style.setProperty('--aside-top', `${Math.round(Math.min(top, fit))}px`);
      el.toggleAttribute('data-tall', fit < top - 16);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener('resize', check);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', check);
    };
  }, []);

  function select(name) {
    if (name === activeName) return;
    const skill = all.find((s) => s.name === name);
    lastByBranch.current[skill.branch] = name;
    playClick();
    setActiveName(name);
    revealDetail();
  }

  // Escritorio: si al elegir una tecnología el encabezado de la ficha quedó
  // fuera de la vista (por ejemplo, al final de la sección, cuando la ficha
  // ya no puede seguir pegada), la página se corre lo justo para mostrarlo
  // debajo de la barra.
  function revealDetail() {
    const el = aside.current;
    if (!el || !window.matchMedia('(min-width: 1081px)').matches) return;
    const top = parseFloat(getComputedStyle(section.current).getPropertyValue('--sticky-top')) || 100;
    const r = el.getBoundingClientRect();
    if (r.top < top - 4) scrollByOffset(r.top - top);
  }

  function step(dir) {
    const i = all.findIndex((s) => s.name === activeName);
    select(all[(i + dir + all.length) % all.length].name);
  }

  // Entrada: categorías, estrellas, nombres y trazos que se dibujan.
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 761px)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: map.current, start: 'top 80%', once: true } });
        tl.from('[data-hub]', { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.14, ease: 'power4.out' })
          .fromTo(
            '[data-draw]',
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.035, clearProps: 'strokeDasharray,strokeDashoffset' },
            0.15,
          )
          .fromTo('[data-bridge]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, clearProps: 'opacity,visibility' }, 0.9)
          .from('[data-node] [data-star]', { scale: 0, autoAlpha: 0, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.04 }, 0.25)
          .from('[data-node] [data-label]', { autoAlpha: 0, x: -10, duration: 0.7, stagger: 0.04, ease: 'power3.out' }, 0.4)
          .from('[data-aura]', { autoAlpha: 0, duration: 1.2 }, 0.6);
      });
      mm.add('(max-width: 760px)', () => {
        gsap.from('[data-tabs] > *, [data-current] [data-node]', {
          autoAlpha: 0,
          y: 14,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: map.current, start: 'top 85%', once: true },
        });
      });
    },
    { scope: section, dependencies: [ready] },
  );

  // Selección: la ficha se renueva, la estrella late y el flujo recorre sus conexiones.
  useGSAP(
    () => {
      if (firstSelect.current) {
        firstSelect.current = false;
        return;
      }
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '[data-detail-item]',
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
      );
      gsap.fromTo('[data-halo]', { scale: 0.5, autoAlpha: 0.9 }, { scale: 2.6, autoAlpha: 0, duration: 0.9, ease: 'power2.out' });
      gsap.fromTo('[data-spark]', { strokeDashoffset: 0.18 }, { strokeDashoffset: -1, duration: 1.1, ease: 'power2.inOut', stagger: 0.08 });
    },
    { scope: section, dependencies: [activeName] },
  );

  const nodeState = (name) => {
    if (name === activeName) return styles.on;
    if (lit?.has(name)) return styles.lit;
    return '';
  };
  const edgeState = (e) => {
    if (hovered && (e.a === hovered || e.b === hovered)) return styles.edgeHot;
    if (e.a === activeName || e.b === activeName) return styles.edgeLive;
    return '';
  };
  const [aX, aY] = lay.stars[activeName];

  return (
    <section ref={section} id="skills" className={`section ${styles.section}`} aria-labelledby="skills-title">
      <Reveal className={styles.head}>
        <div className={styles.headText}>
          <span className="section-tag">{t(copy.tag)}</span>
          <h2 id="skills-title" className="section-title">
            {t(copy.title)}
          </h2>
          <p className={styles.subtitle}>{t(copy.subtitle)}</p>
        </div>
        <div className={styles.legend}>
          <span className={styles.legendLabel}>{t(copy.legendLabel)}</span>
          <ul>
            {Object.entries(tiers).map(([key, label]) => (
              <li key={key}>
                <Star tier={key} />
                {t(label)}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className={styles.layout}>
        <div className={styles.mapCol}>
          {/* Móvil: categorías como índice tipográfico. */}
          <div role="tablist" aria-label={t(copy.categoriesLabel)} className={styles.tabs} data-tabs="">
            {branches.map((b, i) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                id={`skills-tab-${b.id}`}
                aria-selected={i === active.branch}
                aria-controls={`cluster-${b.id}`}
                onClick={() => select(lastByBranch.current[i] ?? b.skills[0].name)}
              >
                <span className={styles.tabIndex}>{pad(i + 1)}</span>
                <span className={styles.tabTitle}>{t(b.title)}</span>
                <span className={styles.tabCount}>{pad(b.skills.length)}</span>
              </button>
            ))}
          </div>

          <div ref={map} className={`${styles.map} ${lay.side ? styles.mapSide : ''}`} style={{ '--map-h': `${lay.h}px` }} data-focus={hovered ? '' : undefined} aria-label={t(copy.mapLabel)} role="group">
            <span
              className={styles.aura}
              data-aura=""
              aria-hidden="true"
              style={{ '--x': `${aX}px`, '--y': `${aY}px` }}
            />
            <svg className={styles.edges} aria-hidden="true" width={lay.w} height={lay.h}>
              {ready &&
                lay.edges.map((e) =>
                  e.bridge ? (
                    <path key={e.id} d={curve(e, lay)} className={`${styles.edge} ${styles.bridge} ${edgeState(e)}`} data-bridge="" />
                  ) : (
                    <path key={e.id} d={curve(e, lay)} pathLength="1" className={`${styles.edge} ${edgeState(e)}`} data-draw="" />
                  ),
                )}
              {ready &&
                lay.edges.filter((e) => e.a === activeName || e.b === activeName).map((e) => (
                  <path
                    key={`${e.id}@${activeName}`}
                    d={curve(e, lay, e.b === activeName)}
                    pathLength="1"
                    className={styles.spark}
                    data-spark=""
                  />
                ))}
            </svg>

            {branches.map((b, bi) => {
              const [hx, hy] = lay.hubs[b.id];
              const current = bi === active.branch;
              return (
                <div
                  key={b.id}
                  id={`cluster-${b.id}`}
                  role="group"
                  aria-labelledby={`hub-title-${b.id}`}
                  className={`${styles.cluster} ${current ? styles.clusterCurrent : ''}`}
                  data-current={current ? '' : undefined}
                >
                  <div className={styles.hub} style={{ '--x': `${hx}px`, '--y': `${hy}px` }} data-hub="">
                    <span className={styles.hubMark} aria-hidden="true" />
                    <span className={styles.hubIndex}>{pad(bi + 1)}</span>
                    <h3 id={`hub-title-${b.id}`} className={styles.hubTitle}>{t(b.title)}</h3>
                    <p className={styles.hubText}>{t(b.text)}</p>
                  </div>
                  <ul className={styles.stars}>
                    {b.skills.map((s) => {
                      const on = s.name === activeName;
                      const [x, y] = lay.stars[s.name];
                      return (
                        <li
                          key={s.name}
                          className={`${styles.node} ${styles[`node_${s.tier}`]} ${nodeState(s.name)}`}
                          style={{ '--x': `${x}px`, '--y': `${y}px` }}
                          data-node=""
                        >
                          <button
                            type="button"
                            className={styles.nodeBtn}
                            aria-pressed={on}
                            onClick={() => select(s.name)}
                            onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(s.name)}
                            onPointerLeave={() => setHovered(null)}
                            onFocus={() => setHovered(s.name)}
                            onBlur={() => setHovered(null)}
                          >
                            <Star tier={s.tier} halo={on} />
                            <span className={styles.label} data-label="">
                              <span className={styles.name}>{s.name}</span>
                              <span className={styles.tier}>{t(tiers[s.tier])}</span>
                            </span>
                            <Icon name="chevronDown" size={18} className={styles.chev} />
                          </button>
                          {on && (
                            <div className={styles.inline}>
                              <Detail skill={active} onOpenProject={onOpenProject} compact />
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            <span className={styles.caption} aria-hidden="true">
              {t(copy.mapCaption).replace('{n}', pad(all.length)).replace('{c}', pad(branches.length))}
            </span>
          </div>
        </div>

        <p className="visually-hidden" aria-live="polite">
          {`${active.name}: ${t(tiers[active.tier])}`}
        </p>

        <Reveal as="aside" ref={aside} className={styles.aside} aria-labelledby="skill-name">
          <Detail skill={active} onOpenProject={onOpenProject} onStep={step} />
        </Reveal>
      </div>
    </section>
  );
}
