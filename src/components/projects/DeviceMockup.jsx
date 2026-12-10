import { useRef } from 'react';
import Picture from '../ui/Picture';
import styles from './DeviceMockup.module.css';

// `sizes` aproximado al ancho real de la pantalla de cada dispositivo.
const SIZES = {
  phone: '(max-width: 720px) 46vw, 240px',
  tablet: '(max-width: 720px) 72vw, 440px',
  laptop: '(max-width: 720px) 80vw, 600px',
  desktop: '(max-width: 720px) 78vw, 580px',
  frame: '(max-width: 720px) 84vw, 560px',
};
const FALLBACK_RATIO = { phone: 9 / 19.5, tablet: 3 / 4, laptop: 16 / 10, desktop: 16 / 9, frame: 4 / 3 };

/**
 * Captura real dentro de un dispositivo dibujado con CSS 3D (teléfono, tablet,
 * notebook, monitor o marco neutro). La pantalla toma la proporción exacta de
 * la imagen, así nunca se deforma ni se recorta. El conjunto se dimensiona con
 * container queries para entrar en el espacio que le den, sin desbordar.
 */
export default function DeviceMockup({ device = 'frame', media, alt, width, height, enlargeLabel, onOpen, priority = false }) {
  const ref = useRef(null);
  const ratio = width && height ? width / height : FALLBACK_RATIO[device] ?? 4 / 3;

  // Con mouse, una inclinación leve sigue al cursor (además del enderezado por CSS).
  function onMove(e) {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--tx', `${(x * 6).toFixed(2)}deg`);
    ref.current.style.setProperty('--ty', `${(-y * 5).toFixed(2)}deg`);
  }
  function onLeave() {
    ref.current?.style.removeProperty('--tx');
    ref.current?.style.removeProperty('--ty');
  }

  const content = (
    <>
      <Picture key={media} id={media} alt={alt} sizes={SIZES[device]} priority={priority} className={styles.img} />
      <span className={styles.glare} aria-hidden="true" />
    </>
  );
  const screen = onOpen ? (
    <button type="button" className={styles.screen} onClick={onOpen}>
      {content}
      {enlargeLabel && <span className="visually-hidden"> — {enlargeLabel}</span>}
    </button>
  ) : (
    <div className={styles.screen}>{content}</div>
  );

  return (
    <div ref={ref} className={styles.stage} data-device={device} style={{ '--r': ratio }} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={styles.rig}>
        {device === 'laptop' ? (
          <>
            <div className={styles.lid}>
              <span className={styles.cam} aria-hidden="true" />
              {screen}
            </div>
            <span className={styles.deck} aria-hidden="true" />
          </>
        ) : device === 'desktop' ? (
          <>
            <div className={styles.monitor}>{screen}</div>
            <span className={styles.neck} aria-hidden="true" />
            <span className={styles.foot} aria-hidden="true" />
          </>
        ) : (
          <div className={styles.body}>
            {device === 'phone' && <span className={styles.island} aria-hidden="true" />}
            {device === 'tablet' && <span className={styles.cam} aria-hidden="true" />}
            {screen}
          </div>
        )}
      </div>
      <span className={styles.floor} aria-hidden="true" />
    </div>
  );
}
