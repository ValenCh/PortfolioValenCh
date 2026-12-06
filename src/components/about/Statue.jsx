import { useCallback, useEffect, useRef, useState } from 'react';
import { about } from '../../data/portfolioData';
import { getProject } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, scrollToId } from '../../lib/motion';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import { HEAD, STAGE_ASPECT, project, ringPoint, wrap } from './orbit';
import styles from './Statue.module.css';

const ideas = about.orbit;
const COUNT = ideas.length;
const STEP = (Math.PI * 2) / COUNT;
// Posición en la que queda la idea elegida: adelante y un poco a la derecha.
const SLOT = 0.42;
// El primer elemento arranca en la posición destacada.
const INITIAL_BASE = SLOT;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Statue({ onOpenProject }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [ready3d, setReady3d] = useState(false);

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);
  // Un filamento por idea en cada capa (delante / detrás del busto).
  const frontLines = useRef([]);
  const backLines = useRef([]);

  // Estado de animación fuera de React (se actualiza en cada cuadro).
  const motion = useRef({
    base: INITIAL_BASE,
    tween: null,
    paused: false,
    pointer: null,
    yaw: 0,
    pitch: 0,
    scrollYaw: 0,
    size: { w: 680, h: 560 },
    visible: false,
    scene: null,
    active: 0,
  });

  /** Posiciona etiquetas y filamentos para el ángulo actual. */
  const layout = useCallback(() => {
    const m = motion.current;
    const { w, h } = m.size;
    for (let i = 0; i < COUNT; i++) {
      const node = nodeRefs.current[i];
      if (!node) continue;
      const a = wrap(m.base + i * STEP);
      const rp = ringPoint(a);
      const p = project(rp, w, h);
      // El filamento nace en el borde de la cabeza, del lado de la idea.
      const dx = rp[0] - HEAD[0];
      const dz = rp[2] - HEAD[2];
      const len = Math.hypot(dx, dz) || 1;
      const head = project([HEAD[0] + (dx / len) * 0.085, HEAD[1] + 0.03, HEAD[2] + (dz / len) * 0.07], w, h);
      const front = Math.cos(a); // 1 adelante, -1 atrás
      const behind = front < -0.2;
      const isActive = i === m.active;
      const scale = isActive ? 1.06 : 0.84 + 0.16 * ((front + 1) / 2);
      node.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      // Pisos de opacidad elegidos para que el texto atenuado siga cumpliendo contraste AA.
      node.style.opacity = isActive ? '1' : (behind ? 0.8 : 0.86 + 0.14 * ((front + 1) / 2)).toFixed(2);
      node.dataset.side = p.x < w / 2 - 6 ? 'l' : 'r';
      node.dataset.layer = behind ? 'back' : 'front';
      const shown = behind ? backLines.current[i] : frontLines.current[i];
      const hidden = behind ? frontLines.current[i] : backLines.current[i];
      if (hidden) hidden.style.display = 'none';
      if (shown) {
        shown.style.display = '';
        shown.setAttribute('x1', head.x.toFixed(1));
        shown.setAttribute('y1', head.y.toFixed(1));
        shown.setAttribute('x2', p.x.toFixed(1));
        shown.setAttribute('y2', p.y.toFixed(1));
        shown.setAttribute('stroke-opacity', isActive ? '0.7' : behind ? '0.14' : '0.24');
        shown.setAttribute('stroke-width', isActive ? '1.3' : '0.85');
      }
    }
  }, []);

  // Bucle principal: rota el halo, orienta la cabeza y renderiza el 3D.
  useEffect(() => {
    const m = motion.current;
    const reduced = prefersReducedMotion();
    const tick = (_time, deltaMs) => {
      if (!m.visible) return;
      const dt = Math.min(0.05, deltaMs / 1000);
      if (!reduced && !m.paused && !m.tween) m.base += dt * 0.13;
      layout();

      // Hacia dónde mira la estatua: al cursor si está encima; si no, a la idea elegida.
      let yawT;
      let pitchT;
      if (m.pointer && !reduced) {
        yawT = m.pointer.x * 0.55;
        pitchT = m.pointer.y * 0.16;
      } else {
        const a = wrap(m.base + m.active * STEP);
        yawT = Math.cos(a) > -0.35 ? Math.max(-0.5, Math.min(0.5, Math.sin(a) * 0.6)) : 0;
        pitchT = -0.04;
      }
      const k = reduced ? 1 : Math.min(1, dt * 3.2);
      m.yaw += (yawT - m.yaw) * k;
      m.pitch += (pitchT - m.pitch) * k;
      if (m.scene) {
        m.scene.setPose(m.yaw + m.scrollYaw, m.pitch);
        m.scene.render();
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [layout]);

  // Tamaño del escenario y visibilidad (solo se anima mientras se ve).
  useEffect(() => {
    const stage = stageRef.current;
    const m = motion.current;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      m.size = { w, h: w / STAGE_ASPECT };
      m.scene?.setSize(m.size.w, m.size.h, Math.min(window.devicePixelRatio || 1, 2));
      layout();
      m.scene?.render();
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([e]) => (m.visible = e.isIntersecting), { rootMargin: '80px' });
    io.observe(stage);
    layout();
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [layout]);

  // Carga diferida del 3D cuando la sección se acerca a la pantalla.
  useEffect(() => {
    const stage = stageRef.current;
    const m = motion.current;
    const saveData = navigator.connection?.saveData;
    if (saveData || !hasWebGL()) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const { createBustScene } = await import('./bustScene.js');
          if (cancelled) return;
          const { w, h } = m.size;
          m.scene = await createBustScene(canvasRef.current, { width: w, height: h, dpr: Math.min(window.devicePixelRatio || 1, 2) });
          if (cancelled) return m.scene.dispose();
          m.scene.setPose(m.yaw, m.pitch);
          m.scene.render();
          setReady3d(true);
        } catch {
          /* Sin 3D: queda la imagen fija */
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(stage);
    return () => {
      cancelled = true;
      io.disconnect();
      m.scene?.dispose();
      m.scene = null;
    };
  }, []);

  // Entrada al hacer scroll y giro leve ligado al desplazamiento.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const m = motion.current;
      gsap.from('[data-stage-anim]', {
        autoAlpha: 0,
        y: 36,
        scale: 0.96,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: { trigger: stageRef.current, start: 'top 82%', once: true },
      });
      ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => (m.scrollYaw = (self.progress - 0.5) * -0.35),
      });
    },
    { scope: stageRef },
  );

  const select = useCallback(
    (i, focus = false) => {
      const m = motion.current;
      const idx = (i + COUNT) % COUNT;
      m.active = idx;
      setActive(idx);
      // Lleva la idea elegida a la posición destacada por el camino más corto.
      const current = wrap(m.base + idx * STEP);
      const delta = wrap(SLOT - current);
      m.tween?.kill();
      if (prefersReducedMotion()) {
        m.base += delta;
        m.tween = null;
        layout();
      } else {
        m.tween = gsap.to(m, {
          base: m.base + delta,
          duration: 0.9,
          ease: 'power3.inOut',
          onComplete: () => (m.tween = null),
        });
      }
      if (focus) nodeRefs.current[idx]?.focus();
    },
    [layout],
  );

  function onKeyDown(e) {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in keys) {
      e.preventDefault();
      select(active + keys[e.key], true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(COUNT - 1, true);
    }
  }

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    const r = stageRef.current.getBoundingClientRect();
    motion.current.pointer = {
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.4) * 2,
    };
  }

  const idea = ideas[active];

  return (
    <div className={styles.wrap}>
      <div
        ref={stageRef}
        className={styles.stage}
        onPointerEnter={(e) => e.pointerType === 'mouse' && (motion.current.paused = true)}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          motion.current.paused = false;
          motion.current.pointer = null;
        }}
        onFocus={() => (motion.current.paused = true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) motion.current.paused = false;
        }}
      >
        <div className={styles.glow} aria-hidden="true" data-stage-anim="">
          <span className={styles.bokeh} style={{ top: '16%', left: '18%', width: 96, height: 96 }} />
          <span className={styles.bokeh} style={{ top: '24%', right: '16%', width: 112, height: 112 }} />
          <span className={styles.bokeh} style={{ top: '48%', left: '30%', width: 64, height: 64 }} />
        </div>

        {/* Capa trasera: ideas y filamentos que pasan detrás de la cabeza */}
        <svg className={`${styles.lines} ${styles.back}`} aria-hidden="true">
          {ideas.map((it, i) => (
            <line key={it.id} ref={(el) => (backLines.current[i] = el)} stroke="#efc995" style={{ display: 'none' }} />
          ))}
        </svg>

        <div className={styles.bust} data-stage-anim="" role="img" aria-label={t(about.statueLabel)}>
          <Picture
            id="statue/busto"
            alt=""
            sizes="(max-width: 960px) 92vw, 680px"
            className={`${styles.poster} ${ready3d ? styles.hidden : ''}`}
          />
          <canvas ref={canvasRef} className={`${styles.canvas} ${ready3d ? styles.shown : ''}`} aria-hidden="true" />
        </div>

        <svg className={`${styles.lines} ${styles.front}`} aria-hidden="true">
          {ideas.map((it, i) => (
            <line key={it.id} ref={(el) => (frontLines.current[i] = el)} stroke="#efc995" />
          ))}
        </svg>

        <div role="tablist" aria-label={t(about.orbitLabel)} className={styles.nodes} onKeyDown={onKeyDown}>
          {ideas.map((it, i) => (
            <button
              key={it.id}
              ref={(el) => (nodeRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`idea-${it.id}`}
              aria-selected={i === active}
              aria-controls="idea-panel"
              tabIndex={i === active ? 0 : -1}
              className={`${styles.node} ${i === active ? styles.active : ''}`}
              onClick={() => select(i)}
            >
              <span className={styles.icon} aria-hidden="true">
                <Icon name={it.icon} size={18} />
              </span>
              <span className={styles.label}>
                <span className={styles.title}>{t(it.title)}</span>
                <span className={styles.sub}>{t(it.sub)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div id="idea-panel" role="tabpanel" aria-labelledby={`idea-${idea.id}`} className={styles.panel} data-stage-anim="">
        <div className={styles.panelHead}>
          <span className={styles.counter}>
            {String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
          </span>
          <div className={styles.arrows}>
            <button type="button" aria-label={t(about.prev)} onClick={() => select(active - 1)}>
              <Icon name="chevronLeft" size={16} />
            </button>
            <button type="button" aria-label={t(about.next)} onClick={() => select(active + 1)}>
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </div>
        <p className={styles.panelTitle}>
          <Icon name={idea.icon} size={18} /> {t(idea.title)}
        </p>
        <p className={styles.panelText} aria-live="polite">
          {t(idea.detail)}
        </p>
        {idea.link && (
          <a
            className={styles.panelLink}
            href={idea.link.section ? `#${idea.link.section}` : `#proyectos`}
            onClick={(e) => {
              e.preventDefault();
              if (idea.link.section) scrollToId(idea.link.section);
              else onOpenProject?.(idea.link.project);
            }}
          >
            {t(idea.link.label)}{' '}
            <Icon name={idea.link.project && getProject(idea.link.project)?.locked ? 'lock' : 'arrowRight'} size={15} />
          </a>
        )}
      </div>
    </div>
  );
}
