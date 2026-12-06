import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { projectsSection, skills as copy, tiers } from '../../data/portfolioData';
import { projectsUsing } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { gsap, prefersReducedMotion } from '../../lib/motion';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import Reveal from '../ui/Reveal';
import SpotlightCard from '../ui/SpotlightCard';
import { warmSpotlight } from '../ui/spotlight';
import styles from './Skills.module.css';

const branches = copy.branches;
const all = branches.flatMap((b, bi) => b.skills.map((s) => ({ ...s, branch: bi })));
const pad = (n) => String(n).padStart(2, '0');
const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

function TierDot({ tier, className = '' }) {
  return <span className={`${styles.tierDot} ${styles[`tier_${tier}`]} ${className}`} aria-hidden="true" />;
}

/** Rama del árbol: raíz a la izquierda, nodos a la derecha y conductos SVG medidos del DOM. */
function Branch({ branch, index, activeName, hovered, onSelect, onHover, hiddenOnMobile }) {
  const { t } = useLanguage();
  const area = useRef(null);
  const [paths, setPaths] = useState([]);
  const isActiveBranch = branch.skills.some((s) => s.name === activeName);

  const measure = useCallback(() => {
    const el = area.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const rootY = box.height / 2;
    const next = [...el.querySelectorAll('[data-skill]')].map((node) => {
      const r = node.getBoundingClientRect();
      const x = r.left - box.left;
      const y = r.top - box.top + r.height / 2;
      const mid = Math.max(14, x - 28);
      const d = `M 0 ${rootY.toFixed(1)} L ${(mid - 30).toFixed(1)} ${rootY.toFixed(1)} C ${mid.toFixed(1)} ${rootY.toFixed(1)}, ${(mid - 4).toFixed(1)} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
      return { name: node.dataset.skill, d };
    });
    setPaths(next);
  }, []);

  useIsoLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(area.current);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div
      className={`${styles.branch} ${isActiveBranch ? styles.branchActive : ''} ${hiddenOnMobile ? styles.mobileHidden : ''}`}
      id={`branch-${branch.id}`}
      role="group"
      aria-labelledby={`branch-title-${branch.id}`}
    >
      <div className={styles.root}>
        <span className={styles.rootLabel}>
          <span className={styles.diamond} aria-hidden="true">
            <i />
          </span>
          {t(copy.branchWord)} {pad(index + 1)}
        </span>
        <h3 id={`branch-title-${branch.id}`} className={styles.branchTitle}>
          {t(branch.title)}
        </h3>
        <p className={styles.branchText}>{t(branch.text)}</p>
      </div>

      <div className={styles.area} ref={area}>
        <svg className={styles.conduits} aria-hidden="true">
          {paths.map((p) => (
            <path key={p.name} d={p.d} className={styles.conduit} data-conduit="" />
          ))}
          {paths.map((p) => (
            <path
              key={`${p.name}-pulse`}
              d={p.d}
              className={`${styles.pulse} ${p.name === activeName ? styles.pulseOn : p.name === hovered ? styles.pulseHover : ''}`}
            />
          ))}
        </svg>
        <div className={styles.nodes}>
          {branch.skills.map((s) => {
            const on = s.name === activeName;
            return (
              <button
                key={s.name}
                type="button"
                data-skill={s.name}
                aria-pressed={on}
                className={`${styles.node} ${on ? styles.nodeOn : ''}`}
                onClick={() => onSelect(s.name)}
                onPointerEnter={() => onHover(s.name)}
                onPointerLeave={() => onHover(null)}
                onFocus={() => onHover(s.name)}
                onBlur={() => onHover(null)}
              >
                <span className={`${styles.orb} ${styles[`orb_${s.tier}`]}`} aria-hidden="true">
                  <Icon name={s.icon} size={17} />
                </span>
                <span className={styles.nodeText}>
                  <span className={styles.nodeName}>{s.name}</span>
                  <span className={styles.nodeTier}>{t(tiers[s.tier])}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Skills({ onOpenProject }) {
  const { t } = useLanguage();
  const [activeName, setActiveName] = useState('React');
  const [hovered, setHovered] = useState(null);
  const [mobileBranch, setMobileBranch] = useState(0);
  const hud = useRef(null);

  const active = all.find((s) => s.name === activeName);
  const related = projectsUsing(active.name);

  function select(name) {
    setActiveName(name);
    if (!prefersReducedMotion() && hud.current) {
      gsap.fromTo(hud.current, { autoAlpha: 0.2, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'all' });
    }
  }

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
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
                <TierDot tier={key} />
                {t(label)}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div role="tablist" aria-label={t(copy.title)} className={styles.tabs}>
        {branches.map((b, i) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={i === mobileBranch}
            aria-controls={`branch-${b.id}`}
            onClick={() => setMobileBranch(i)}
          >
            {pad(i + 1)} · {t(b.title)}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        <Reveal className={styles.tree}>
          <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
          <div className={styles.hudBar}>
            <span>
              <i aria-hidden="true" />
              {t(copy.hudBar)}
            </span>
            <span className="accent">{t(copy.branchActive).replace('{n}', pad(active.branch + 1))}</span>
          </div>
          <div className={styles.branches}>
            {branches.map((b, i) => (
              <Branch
                key={b.id}
                branch={b}
                index={i}
                activeName={activeName}
                hovered={hovered}
                onSelect={select}
                onHover={setHovered}
                hiddenOnMobile={i !== mobileBranch}
              />
            ))}
          </div>
        </Reveal>

        <p className="visually-hidden" aria-live="polite">
          {`${active.name}: ${t(tiers[active.tier])}`}
        </p>
        <Reveal as="aside" className={styles.hudCol} aria-labelledby="skill-name">
          <SpotlightCard {...warmSpotlight} className={styles.hud}>
          <div className={styles.hudTop}>
            <span className={styles.hudTag}>
              {pad(active.branch + 1)} · {t(branches[active.branch].title)}
            </span>
            <span className={styles.hudTier}>
              <TierDot tier={active.tier} />
              {t(tiers[active.tier])}
            </span>
          </div>
          <div ref={hud} className={styles.hudBody}>
            <div className={styles.hudHead}>
              <span className={`${styles.orb} ${styles.orbLg} ${styles[`orb_${active.tier}`]}`} aria-hidden="true">
                <Icon name={active.icon} size={20} />
              </span>
              <div>
                <span className={styles.hudLabel}>{t(copy.selected)}</span>
                <h3 id="skill-name" className={styles.hudName}>
                  {active.name}
                </h3>
              </div>
            </div>
            <div className={styles.hudBlock}>
              <span className={styles.hudLabel}>{t(copy.whatIs)}</span>
              <p className={styles.hudDesc}>{t(active.desc)}</p>
            </div>
            <div className={`${styles.hudBlock} ${styles.hudDivider}`}>
              <span className={styles.hudLabel}>{t(copy.whatFor)}</span>
              <p className={styles.hudUse}>{t(active.use)}</p>
            </div>
            <div className={`${styles.hudBlock} ${styles.hudDivider}`}>
              <span className={styles.hudLabel}>{t(copy.appearsIn)}</span>
              {related.length ? (
                <ul className={styles.related}>
                  {related.map((p) => (
                    <li key={p.slug}>
                      <button type="button" onClick={() => onOpenProject(p.slug)}>
                        <Picture id={p.cover.media[0]} alt="" sizes="64px" className={`${styles.thumb} ${p.locked ? styles.thumbLocked : ''}`} />
                        <span className={styles.relText}>
                          <span className={styles.relName}>{t(p.title)}</span>
                          <span className={styles.relMeta}>{p.year}</span>
                        </span>
                        <span className={styles.relOpen}>
                          {p.locked ? (
                            <>
                              <Icon name="lock" size={13} /> {t(projectsSection.comingSoon)}
                            </>
                          ) : (
                            <>
                              {t(copy.open)} <Icon name="arrowRight" size={13} />
                            </>
                          )}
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
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
