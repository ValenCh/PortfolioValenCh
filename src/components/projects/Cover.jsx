import { useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Picture from '../ui/Picture';
import { media as mediaInfo } from '../../data/media';
import Icon from '../ui/Icon';
import { projectsSection } from '../../data/portfolioData';
import styles from './Cover.module.css';

/**
 * Composición de capturas reales de un proyecto: dos teléfonos, o un
 * navegador con un teléfono superpuesto. Con puntero fino, las capas se
 * inclinan a distinta profundidad siguiendo el cursor.
 */
export default function Cover({ project, interactive = true, priority = false, compact = false }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { layout, media } = project.cover;
  const alt = (id) => {
    const item = project.gallery.flatMap((g) => g.items).find((i) => i.media === id);
    return item ? t(item.alt) : '';
  };

  const locked = Boolean(project.locked);
  // Proporción real de la imagen única: la placa compacta la usa para
  // dimensionar el marco sin franjas vacías ni recortes.
  const shotRatio = (id) => {
    const m = mediaInfo(id);
    return m ? { '--r': m.width / m.height } : undefined;
  };

  function onMove(e) {
    if (!interactive || locked || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    ref.current.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    ref.current.style.setProperty('--px', x.toFixed(3));
    ref.current.style.setProperty('--py', y.toFixed(3));
  }
  function onLeave() {
    ['--rx', '--ry', '--px', '--py'].forEach((p) => ref.current?.style.removeProperty(p));
  }

  return (
    <div
      ref={ref}
      className={`${styles.cover} ${styles[layout]} ${locked ? styles.locked : ''} ${compact ? styles.compact : ''}`}
      style={{ '--accent': project.theme.accent, '--glow': project.theme.glow }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className={styles.scene}>
        {!media.length ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              <Icon name="spark" size={20} />
            </span>
            <span className={styles.emptyLabel}>{t(projectsSection.noMedia)}</span>
          </div>
        ) : layout === 'single' ? (
          <figure className={styles.shot} style={shotRatio(media[0])}>
            <Picture id={media[0]} alt={alt(media[0])} sizes="(max-width: 900px) 72vw, 480px" priority={priority} />
          </figure>
        ) : layout === 'phones' ? (
          <>
            <figure className={`${styles.phone} ${styles.back}`}>
              <Picture id={media[1]} alt={alt(media[1])} sizes="170px" priority={priority} />
            </figure>
            <figure className={`${styles.phone} ${styles.front}`}>
              <Picture id={media[0]} alt={alt(media[0])} sizes="190px" priority={priority} />
            </figure>
          </>
        ) : (
          <>
            <figure className={styles.browser}>
              <span className={styles.bar} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <Picture id={media[0]} alt={alt(media[0])} sizes="(max-width: 900px) 72vw, 480px" priority={priority} />
            </figure>
            <figure className={`${styles.phone} ${styles.overlay}`}>
              <Picture id={media[1]} alt={alt(media[1])} sizes="120px" priority={priority} />
            </figure>
          </>
        )}
      </div>
      {locked && (
        <div className={styles.lock}>
          <span className={styles.lockIcon} aria-hidden="true">
            <Icon name="lock" size={22} />
          </span>
          <span className={styles.lockLabel}>{t(projectsSection.comingSoon)}</span>
          {!compact && <span className={styles.lockNote}>{t(projectsSection.lockedNote)}</span>}
        </div>
      )}
    </div>
  );
}
