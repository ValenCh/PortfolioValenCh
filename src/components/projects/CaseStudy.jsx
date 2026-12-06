import { useEffect, useRef, useState } from 'react';
import { kinds, ui } from '../../data/portfolioData';
import { projects, getProject } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useDialog } from '../../hooks/useDialog';
import Cover from './Cover';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import styles from './CaseStudy.module.css';

function Gallery({ project }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState(0);
  const [zoom, setZoom] = useState(null);
  const groups = project.gallery;
  const group = groups[tab] ?? groups[0];

  function onTabKey(e) {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = (tab + dir + groups.length) % groups.length;
    setTab(next);
    e.currentTarget.parentElement.children[next]?.focus();
  }

  return (
    <div>
      {groups.length > 1 && (
        <div role="tablist" className={styles.tabs} aria-label={t(ui.case.gallery)}>
          {groups.map((g, i) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={i === tab}
              tabIndex={i === tab ? 0 : -1}
              onKeyDown={onTabKey}
              onClick={() => {
                setTab(i);
                setZoom(null);
              }}
            >
              {t(g.label)}
            </button>
          ))}
        </div>
      )}
      {group.note && <p className={styles.note}>{t(group.note)}</p>}
      <ul className={`${styles.shots} ${group.device === 'phone' ? styles.phones : styles.browsers}`} role={groups.length > 1 ? 'tabpanel' : undefined}>
        {group.items.map((item) => (
          <li key={item.media}>
            <figure>
              <button
                type="button"
                className={styles.shot}
                aria-label={`${t(item.caption)} — ${t({ es: 'ampliar', en: 'enlarge' })}`}
                onClick={() => setZoom(item)}
              >
                <Picture id={item.media} alt={t(item.alt)} sizes={group.device === 'phone' ? '220px' : '(max-width: 820px) 90vw, 440px'} />
              </button>
              <figcaption>{t(item.caption)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {zoom && (
        <div
          className={styles.zoom}
          role="group"
          aria-label={t(zoom.caption)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              e.stopPropagation();
              setZoom(null);
            }
          }}
          onClick={(e) => e.target === e.currentTarget && setZoom(null)}
        >
          <button type="button" className={styles.zoomClose} onClick={() => setZoom(null)} aria-label={t(ui.close)} autoFocus>
            <Icon name="close" size={20} />
          </button>
          <Picture id={zoom.media} alt={t(zoom.alt)} sizes="90vw" className={styles.zoomImg} />
          <p>{t(zoom.caption)}</p>
        </div>
      )}
    </div>
  );
}

export default function CaseStudy({ slug, onClose, onOpenProject }) {
  const { t } = useLanguage();
  const project = slug ? getProject(slug) : null;
  const [shown, setShown] = useState(project);
  const ref = useDialog(Boolean(project), onClose);
  const scroller = useRef(null);

  // Conserva el contenido mientras el diálogo se cierra; al cambiar de proyecto vuelve arriba.
  useEffect(() => {
    if (!project) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(project);
    scroller.current?.scrollTo({ top: 0 });
  }, [project]);

  const p = shown;
  const open = projects.filter((x) => !x.locked);
  const nextProject = p && open.length > 1 ? open[(open.indexOf(p) + 1) % open.length] : null;
  const facts = p
    ? [
        [ui.case.year, p.year],
        [ui.case.context, p.context],
        [ui.case.role, p.role],
        [ui.case.team, p.team],
        [ui.case.status, p.status],
      ].filter(([, v]) => v)
    : [];

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="case-title" data-lenis-prevent="">
      {p && (
        <div className={styles.sheet} ref={scroller} style={{ '--accent': p.theme.accent, '--glow': p.theme.glow }}>
          <header className={styles.top}>
            <button type="button" className={styles.back} onClick={onClose}>
              <Icon name="arrowLeft" size={18} /> {t(ui.case.back)}
            </button>
            <span className={styles.kicker}>
              {p.year} · {t(kinds[p.kind])}
            </span>
            <button type="button" className={styles.close} onClick={onClose} aria-label={t(ui.close)}>
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className={styles.content}>
            <div className={styles.hero}>
              <h2 id="case-title" className={styles.title} tabIndex={-1}>
                {t(p.title)}
              </h2>
              <p className={styles.tagline}>{t(p.tagline)}</p>
              <p className={styles.summary}>{t(p.summary)}</p>
              {(p.links.demo || p.links.repo) && (
                <div className={styles.links}>
                  {p.links.demo && (
                    <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className={styles.linkPrimary}>
                      {t(ui.case.demo)} <Icon name="external" size={16} />
                    </a>
                  )}
                  {p.links.repo && (
                    <a href={p.links.repo} target="_blank" rel="noopener noreferrer" className={styles.linkSecondary}>
                      <Icon name="github" size={16} /> {t(ui.case.repo)}
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className={styles.coverWrap}>
              <Cover project={p} />
            </div>

            <dl className={styles.facts}>
              {facts.map(([label, value]) => (
                <div key={label.es}>
                  <dt>{t(label)}</dt>
                  <dd>{t(value)}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.twoCol}>
              <section>
                <h3>{t(ui.case.problem)}</h3>
                <p>{t(p.problem)}</p>
              </section>
              <section>
                <h3>{t(ui.case.goal)}</h3>
                <p>{t(p.goal)}</p>
              </section>
            </div>

            <section className={styles.block}>
              <h3>{t(ui.case.features)}</h3>
              <ul className={styles.features}>
                {p.features.map((f) => (
                  <li key={t(f.title)}>
                    <h4>{t(f.title)}</h4>
                    <p>{t(f.text)}</p>
                  </li>
                ))}
              </ul>
            </section>

            {p.architecture && (
              <section className={styles.block}>
                <h3>{t(ui.case.architecture)}</h3>
                <p className={styles.caption}>{t(p.architecture.caption)}</p>
                <ol className={styles.arch}>
                  {p.architecture.nodes.map((n) => (
                    <li key={n.id} className={n.main ? styles.archMain : undefined}>
                      <strong>{t(n.label)}</strong>
                      {n.detail && <span>{t(n.detail)}</span>}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className={styles.block}>
              <h3>{t(ui.case.gallery)}</h3>
              <Gallery key={p.slug} project={p} />
            </section>

            <section className={styles.block}>
              <h3>{t(ui.case.decisions)}</h3>
              <ol className={styles.decisions}>
                {p.decisions.map((d, i) => (
                  <li key={t(d.title)}>
                    <span className={styles.num} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4>{t(d.title)}</h4>
                      <p>{t(d.text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.block}>
              <h3>{t(ui.case.stack)}</h3>
              <ul className={styles.stack}>
                {p.stack.map((s) => (
                  <li key={s} className="pill pill--md">
                    {s}
                  </li>
                ))}
              </ul>
              {p.stackNote && <p className={styles.caption}>{t(p.stackNote)}</p>}
            </section>

            {nextProject && nextProject !== p && (
              <button type="button" className={styles.next} onClick={() => onOpenProject(nextProject.slug)}>
                <span>{t(ui.case.next)}</span>
                <strong>
                  {t(nextProject.title)} <Icon name="arrowRight" size={22} />
                </strong>
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
