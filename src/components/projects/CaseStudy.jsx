import { useEffect, useRef, useState } from 'react';
import { kinds, ui, projectsSection } from '../../data/portfolioData';
import { projects, getProject } from '../../data/projects';
import { media } from '../../data/media';
import { useLanguage } from '../../context/LanguageContext';
import { useDialog } from '../../hooks/useDialog';
import { projectScreens } from './device';
import DeviceMockup from './DeviceMockup';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import styles from './CaseStudy.module.css';

const pad = (n) => String(n).padStart(2, '0');
const trimDot = (s) => (typeof s === 'string' ? s.replace(/\.\s*$/, '') : s);

/** Capturas del proyecto, una a la vez, dentro del dispositivo que representan. */
function ScreenViewer({ project, onZoom }) {
  const { t } = useLanguage();
  const screens = projectScreens(project, media);
  const [index, setIndex] = useState(0);

  if (!screens.length) {
    return (
      <div className={styles.viewer}>
        <div className={`${styles.stage} ${styles.empty}`}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <Icon name="spark" size={20} />
          </span>
          <span>{t(projectsSection.noMedia)}</span>
        </div>
      </div>
    );
  }

  const total = screens.length;
  const s = screens[Math.min(index, total - 1)];
  const go = (dir) => setIndex((i) => (i + dir + total) % total);
  const onKeyDown = (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir || total < 2) return;
    e.preventDefault();
    go(dir);
  };

  return (
    <figure className={styles.viewer} onKeyDown={onKeyDown}>
      <div className={styles.stage} data-device={s.device}>
        <DeviceMockup
          device={s.device}
          media={s.media}
          alt={t(s.alt)}
          width={s.width}
          height={s.height}
          enlargeLabel={t(ui.case.enlarge)}
          onOpen={(e) => onZoom(s, e.currentTarget)}
          priority
        />
      </div>
      <figcaption className={styles.shotBar}>
        {total > 1 && (
          <button type="button" className={styles.shotBtn} onClick={() => go(-1)} aria-label={t(ui.case.prevShot)}>
            <Icon name="arrowLeft" size={16} />
          </button>
        )}
        <p className={styles.shotText} aria-live="polite">
          {total > 1 && (
            <span className={styles.shotCount}>
              {pad(index + 1)} / {pad(total)}
            </span>
          )}
          <span>
            {s.group && project.gallery.length > 1 && <span className={styles.shotGroup}>{t(s.group)} · </span>}
            {t(s.caption)}
          </span>
        </p>
        {total > 1 && (
          <button type="button" className={styles.shotBtn} onClick={() => go(1)} aria-label={t(ui.case.nextShot)}>
            <Icon name="arrowRight" size={16} />
          </button>
        )}
      </figcaption>
    </figure>
  );
}

/** Módulos de la arquitectura: en secuencia (flechas) solo si los datos son una lista lineal. */
function ArchitectureFlow({ architecture }) {
  const { t } = useLanguage();
  const sequential = !architecture.edges;
  const List = sequential ? 'ol' : 'ul';
  return (
    <List className={`${styles.flow} ${sequential ? styles.flowSeq : ''}`} aria-label={t(architecture.caption)}>
      {architecture.nodes.map((n) => (
        <li key={n.id} className={n.main ? styles.flowMain : undefined}>
          <span>{t(n.label)}</span>
        </li>
      ))}
    </List>
  );
}

/** Bloques 01–03. Solo se muestran los que tienen contenido. */
function CaseBlocks({ p }) {
  const { t } = useLanguage();
  const blocks = [
    p.problem && { id: 'problem', title: ui.case.problem, body: <p>{t(p.problem)}</p> },
    (p.goal || p.architecture) && {
      id: 'solution',
      title: ui.case.solution,
      body: (
        <>
          {p.goal && <p>{t(p.goal)}</p>}
          {p.architecture && <ArchitectureFlow architecture={p.architecture} />}
        </>
      ),
    },
    (p.role || p.context) && {
      id: 'role',
      title: ui.case.roleContext,
      body: (
        <>
          {p.role && <p>{t(p.role)}</p>}
          {p.context && <p className={styles.muted}>{t(p.context)}</p>}
        </>
      ),
    },
  ].filter(Boolean);

  return (
    <div className={styles.blocks}>
      {blocks.map((b, i) => (
        <section key={b.id} className={styles.blockItem} aria-labelledby={`case-${b.id}`}>
          <h3 id={`case-${b.id}`}>
            <span className={styles.blockNum} aria-hidden="true">
              {pad(i + 1)}
            </span>
            {t(b.title)}
          </h3>
          {b.body}
        </section>
      ))}
    </div>
  );
}

/** El detalle largo (resumen, funcionalidades, decisiones) queda disponible, plegado. */
function CaseDetails({ p }) {
  const { t } = useLanguage();
  const hasAny = p.summary || p.features?.length || p.decisions?.length || p.stackNote;
  if (!hasAny) return null;
  return (
    <details className={styles.more}>
      <summary>
        <span>{t(ui.case.details)}</span>
        <Icon name="arrowRight" size={16} />
      </summary>
      <div className={styles.moreBody}>
        {p.summary && (
          <section>
            <h4>{t(ui.case.overview)}</h4>
            <p>{t(p.summary)}</p>
          </section>
        )}
        {p.features?.length > 0 && (
          <section>
            <h4>{t(ui.case.features)}</h4>
            <ul className={styles.features}>
              {p.features.map((f) => (
                <li key={t(f.title)}>
                  <strong>{t(f.title)}</strong>
                  <p>{t(f.text)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {p.decisions?.length > 0 && (
          <section>
            <h4>{t(ui.case.decisions)}</h4>
            <ol className={styles.decisions}>
              {p.decisions.map((d, i) => (
                <li key={t(d.title)}>
                  <span className={styles.blockNum} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <strong>{t(d.title)}</strong>
                    <p>{t(d.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {p.stackNote && (
          <section>
            <h4>{t(ui.case.stackNote)}</h4>
            <p>{t(p.stackNote)}</p>
          </section>
        )}
      </div>
    </details>
  );
}

export default function CaseStudy({ slug, onClose, onOpenProject }) {
  const { t } = useLanguage();
  const project = slug ? getProject(slug) : null;
  const [shown, setShown] = useState(project);
  const [zoom, setZoom] = useState(null);
  const ref = useDialog(Boolean(project), onClose);
  const zoomFrom = useRef(null);

  // Conserva el contenido mientras el diálogo se cierra.
  useEffect(() => {
    if (!project) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(project);
    setZoom(null);
  }, [project]);

  // Al cerrar la ampliación, el foco vuelve a la captura (cuando la hoja ya no es inerte).
  useEffect(() => {
    if (zoom || !zoomFrom.current) return;
    zoomFrom.current.focus({ preventScroll: true });
    zoomFrom.current = null;
  }, [zoom]);

  function openZoom(item, from) {
    zoomFrom.current = from;
    setZoom(item);
  }
  function closeZoom() {
    setZoom(null);
  }

  const p = shown;
  const open = projects.filter((x) => !x.locked);
  const at = p ? open.indexOf(p) : -1;
  const hasPager = at >= 0 && open.length > 1;
  const prev = hasPager ? open[(at - 1 + open.length) % open.length] : null;
  const next = hasPager ? open[(at + 1) % open.length] : null;
  const who = p ? (p.team ? (p.kind === 'team' ? [p.team] : [kinds[p.kind], p.team]) : [kinds[p.kind]]) : [];

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="case-title" aria-describedby="case-lead" data-lenis-prevent="">
      {p && (
        <div className={styles.sheet} style={{ '--accent': p.theme.accent, '--glow': p.theme.glow }} inert={zoom ? true : undefined}>
          <header className={styles.top}>
            <p className={styles.meta}>
              {at >= 0 && (
                <span className={styles.index}>
                  <span className="visually-hidden">
                    {t(ui.case.project)} {at + 1} {t(ui.case.of)} {open.length}
                  </span>
                  <span aria-hidden="true">
                    {pad(at + 1)}
                    <span className={styles.indexTotal}> / {pad(open.length)}</span>
                  </span>
                </span>
              )}
              <span>{p.year}</span>
              {who.map((w) => (
                <span key={t(w)} className={styles.metaHideSm}>
                  {t(w)}
                </span>
              ))}
              {p.status && (
                <span className={styles.status}>
                  <i className={styles.dot} aria-hidden="true" />
                  {trimDot(t(p.status))}
                </span>
              )}
            </p>
            <button type="button" className={styles.close} onClick={onClose} aria-label={t(ui.close)}>
              <Icon name="close" size={18} />
            </button>
          </header>

          <div key={p.slug} className={styles.body}>
            <div className={styles.hero}>
              <div className={styles.info}>
                <span className={styles.kicker}>{t(ui.case.label)}</span>
                <h2 id="case-title" className={styles.title} tabIndex={-1}>
                  {t(p.title)}
                </h2>
                <p id="case-lead" className={styles.lead}>
                  {t(p.tagline)}
                </p>
                {p.stack?.length > 0 && (
                  <ul className={styles.stack} aria-label={t(ui.case.stack)}>
                    {p.stack.map((s) => (
                      <li key={s} className="pill">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <ScreenViewer project={p} onZoom={openZoom} />
            </div>

            <CaseBlocks p={p} />
            <CaseDetails p={p} />
          </div>

          {(p.links.demo || p.links.repo || hasPager) && (
            <footer className={styles.bar}>
              <div className={styles.links}>
                {p.links.demo && (
                  <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className={styles.linkPrimary}>
                    {t(ui.case.demo)} <Icon name="external" size={15} />
                  </a>
                )}
                {p.links.repo && (
                  <a href={p.links.repo} target="_blank" rel="noopener noreferrer" className={styles.linkSecondary}>
                    <Icon name="github" size={15} /> {t(ui.case.repo)}
                  </a>
                )}
              </div>
              {hasPager && (
                <nav className={styles.pager} aria-label={t(ui.case.navigation)}>
                  <button type="button" className={styles.pagerBtn} onClick={() => onOpenProject(prev.slug)}>
                    <Icon name="arrowLeft" size={18} />
                    <span className={styles.pagerText}>
                      <small>{t(ui.case.prev)}</small>
                      <strong>{t(prev.title)}</strong>
                    </span>
                  </button>
                  <button type="button" className={`${styles.pagerBtn} ${styles.pagerNext}`} onClick={() => onOpenProject(next.slug)}>
                    <span className={styles.pagerText}>
                      <small>{t(ui.case.next)}</small>
                      <strong>{t(next.title)}</strong>
                    </span>
                    <Icon name="arrowRight" size={18} />
                  </button>
                </nav>
              )}
            </footer>
          )}
        </div>
      )}

      {zoom && (
        <div
          className={styles.zoom}
          role="group"
          aria-label={t(zoom.caption)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              e.stopPropagation();
              closeZoom();
            }
          }}
          onClick={(e) => e.target === e.currentTarget && closeZoom()}
        >
          <button type="button" className={styles.zoomClose} onClick={closeZoom} aria-label={t(ui.close)} autoFocus>
            <Icon name="close" size={20} />
          </button>
          <Picture id={zoom.media} alt={t(zoom.alt)} sizes="90vw" className={styles.zoomImg} />
          <p>{t(zoom.caption)}</p>
        </div>
      )}
    </dialog>
  );
}
