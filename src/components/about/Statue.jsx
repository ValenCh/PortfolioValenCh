import { useCallback, useEffect, useRef, useState } from 'react';
import { about } from '../../data/portfolioData';
import { getProject } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, scrollToId } from '../../lib/motion';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import { HEAD, project } from './orbit';
import styles from './Statue.module.css';

const ideas = about.orbit;
const COUNT = ideas.length;
const pad = (n) => String(n).padStart(2, '0');

// Sistema de coordenadas del escenario (misma proporción que la cámara 3D).
const VB_W = 680;
const VB_H = 560;
const headPx = project(HEAD, VB_W, VB_H);
// Centro visual de la cabeza (un poco más arriba que el punto de los filamentos 3D).
const HEAD_C = { x: headPx.x, y: headPx.y - 0.04 * VB_H };
const HEAD_R = { x: 0.085 * VB_W, y: 0.15 * VB_H };

/*
 * Las seis ideas, en sentido horario desde arriba a la izquierda: dos arcos
 * simétricos alrededor de la cabeza que dejan libre la silueta del busto.
 * x / y en fracciones del escenario; `side` indica hacia dónde se lee el texto;
 * `depth` da un paralaje mínimo con el cursor.
 */
const SLOTS = [
  { x: 0.3, y: 0.1, side: 'l', depth: 0.8 },
  { x: 0.7, y: 0.1, side: 'r', depth: 0.8 },
  { x: 0.78, y: 0.31, side: 'r', depth: 1.2 },
  { x: 0.74, y: 0.52, side: 'r', depth: 1 },
  { x: 0.26, y: 0.52, side: 'l', depth: 1 },
  { x: 0.22, y: 0.31, side: 'l', depth: 1.2 },
];

/** Filamento orgánico desde el borde de la cabeza hasta la idea (en unidades del viewBox). */
function filament(i, dx = 0, dy = 0) {
  const s = SLOTS[i];
  const nx = s.x * VB_W + dx;
  const ny = s.y * VB_H + dy;
  const ang = Math.atan2(ny - HEAD_C.y, nx - HEAD_C.x);
  const sx = HEAD_C.x + Math.cos(ang) * HEAD_R.x;
  const sy = HEAD_C.y + Math.sin(ang) * HEAD_R.y;
  // El final se acerca a la idea en horizontal: la curva "sale" de la cabeza y se apoya en el nodo.
  const ex = nx + (s.side === 'l' ? 18 : -18);
  const c1x = sx + (nx - sx) * 0.45;
  const c1y = sy;
  const c2x = ex + (s.side === 'l' ? 26 : -26);
  const c2y = ny;
  const f = (n) => n.toFixed(1);
  return `M ${f(sx)} ${f(sy)} C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(ex)} ${f(ny)}`;
}
const BASE_PATHS = SLOTS.map((_, i) => filament(i));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function IdeaLink({ link, onOpenProject }) {
  const { t } = useLanguage();
  const locked = link.project && getProject(link.project)?.locked;
  return (
    <a
      className={styles.infoLink}
      href={link.section ? `#${link.section}` : '#proyectos'}
      onClick={(e) => {
        e.preventDefault();
        if (link.section) scrollToId(link.section);
        else onOpenProject?.(link.project);
      }}
    >
      {t(link.label)}
      <Icon name={locked ? 'lock' : 'arrowRight'} size={15} />
    </a>
  );
}

export default function Statue({ onOpenProject }) {
  const { t } = useLanguage();
  // pinned: idea fijada con clic. preview: idea bajo el cursor o con foco.
  const [pinned, setPinned] = useState(null);
  const [preview, setPreview] = useState(null);
  const [focusIdx, setFocusIdx] = useState(0);
  const [ready3d, setReady3d] = useState(false);
  const shown = preview ?? pinned;

  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);
  const lineRefs = useRef([]);

  // Estado de animación fuera de React (se actualiza en cada cuadro).
  const motion = useRef({
    pointer: null,
    par: { x: 0, y: 0 },
    t: 0,
    yaw: 0,
    pitch: 0,
    spin: 0,
    drag: 0,
    dragging: null,
    scrollYaw: 0,
    drawn: { yaw: NaN, pitch: NaN, spin: NaN, px: NaN, py: NaN },
    visible: false,
    scene: null,
    look: null,
  });
  useEffect(() => {
    motion.current.look = shown;
  }, [shown]);

  // El busto sigue al cursor en toda la sección, no solo sobre el escenario.
  useEffect(() => {
    const stage = stageRef.current;
    const area = stage.closest('section') ?? stage;
    const m = motion.current;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = stage.getBoundingClientRect();
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      m.pointer = {
        x: clamp(((e.clientX - r.left) / r.width - 0.5) * 2),
        y: clamp(((e.clientY - r.top) / r.height - 0.35) * 2),
      };
    };
    const leave = () => (m.pointer = null);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
    };
  }, []);

  // Bucle: respiración del busto, mirada, giro por arrastre, halo y paralaje de las ideas.
  useEffect(() => {
    const m = motion.current;
    const reduced = prefersReducedMotion();
    const tick = (_time, deltaMs) => {
      if (!m.visible) return;
      const dt = Math.min(0.05, deltaMs / 1000);
      const k = reduced ? 1 : Math.min(1, dt * 3.2);
      m.t += dt;

      // Las ideas acompañan al cursor apenas unos píxeles: profundidad, no movimiento constante.
      if (!reduced) {
        const tx = m.pointer ? m.pointer.x * 7 : 0;
        const ty = m.pointer ? m.pointer.y * 5 : 0;
        m.par.x += (tx - m.par.x) * k;
        m.par.y += (ty - m.par.y) * k;
        if (Math.abs(m.par.x - m.drawn.px) + Math.abs(m.par.y - m.drawn.py) > 0.02) {
          m.drawn.px = m.par.x;
          m.drawn.py = m.par.y;
          // El viewBox escala con el escenario: convertir px a unidades.
          const unit = VB_W / (stageRef.current?.clientWidth || VB_W);
          for (let i = 0; i < COUNT; i++) {
            const d = SLOTS[i].depth;
            const dx = m.par.x * d;
            const dy = m.par.y * d;
            const node = nodeRefs.current[i];
            if (node) node.style.translate = `${dx.toFixed(2)}px ${dy.toFixed(2)}px`;
            lineRefs.current[i]?.forEach((el) => el?.setAttribute('d', filament(i, dx * unit, dy * unit)));
          }
        }
      }

      // Mirada: a la idea activa; si no, al cursor con una respiración leve; en reposo, un vaivén lento.
      const sway = reduced ? 0 : Math.sin((m.t * Math.PI * 2) / 16) * 0.24;
      const nod = reduced ? 0 : Math.sin((m.t * Math.PI * 2) / 11) * 0.035;
      let yawT = sway;
      let pitchT = -0.04 + nod;
      if (m.look !== null) {
        const s = SLOTS[m.look];
        yawT = Math.max(-0.5, Math.min(0.5, (s.x - 0.5) * 1.5));
        pitchT = Math.max(-0.22, Math.min(0.2, (s.y - 0.3) * 0.7));
      } else if (m.pointer && !reduced) {
        yawT = m.pointer.x * 0.5 + sway * 0.25;
        pitchT = m.pointer.y * 0.14 + nod;
      }
      m.yaw += (yawT - m.yaw) * k;
      m.pitch += (pitchT - m.pitch) * k;
      // Al soltar, el giro por arrastre vuelve solo a su lugar.
      if (!m.dragging) m.drag += (0 - m.drag) * (reduced ? 1 : Math.min(1, dt * 1.8));
      if (!reduced) m.spin += dt * 0.12;

      const yaw = m.yaw + m.drag + m.scrollYaw;
      if (
        m.scene &&
        (Math.abs(yaw - m.drawn.yaw) > 1e-4 || Math.abs(m.pitch - m.drawn.pitch) > 1e-4 || m.spin !== m.drawn.spin)
      ) {
        m.drawn.yaw = yaw;
        m.drawn.pitch = m.pitch;
        m.drawn.spin = m.spin;
        m.scene.setPose(yaw, m.pitch);
        m.scene.setSpin(m.spin);
        m.scene.render();
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  // Arrastrar el busto lo hace girar sobre su eje (mouse o dedo).
  function onDragStart(e) {
    if (e.target.closest('button') || e.button > 0) return;
    const m = motion.current;
    m.dragging = { x: e.clientX, from: m.drag, id: e.pointerId };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }
  function onDragMove(e) {
    const m = motion.current;
    if (!m.dragging || m.dragging.id !== e.pointerId) return;
    const w = stageRef.current.clientWidth || 1;
    m.drag = Math.max(-1.6, Math.min(1.6, m.dragging.from + ((e.clientX - m.dragging.x) / w) * Math.PI * 1.4));
  }
  function onDragEnd() {
    motion.current.dragging = null;
  }

  // Tamaño del escenario y visibilidad (solo se anima mientras se ve).
  useEffect(() => {
    const stage = stageRef.current;
    const m = motion.current;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      m.scene?.setSize(w, w / (VB_W / VB_H), Math.min(window.devicePixelRatio || 1, 2));
      m.drawn.yaw = NaN;
      m.drawn.px = NaN;
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([e]) => (m.visible = e.isIntersecting), { rootMargin: '80px' });
    io.observe(stage);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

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
          const w = stage.clientWidth;
          m.scene = await createBustScene(canvasRef.current, { width: w, height: w / (VB_W / VB_H), dpr: Math.min(window.devicePixelRatio || 1, 2) });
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

  // Entrada al hacer scroll: busto, filamentos que se dibujan, ideas y zona de lectura.
  useGSAP(
    () => {
      const m = motion.current;
      ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => (m.scrollYaw = prefersReducedMotion() ? 0 : (self.progress - 0.5) * -0.3),
      });
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: stageRef.current, start: 'top 78%', once: true } });
      tl.from('[data-stage-anim]', { autoAlpha: 0, y: 36, scale: 0.97, duration: 1.2, ease: 'power4.out' })
        .fromTo(
          '[data-filament]',
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.08, clearProps: 'strokeDasharray,strokeDashoffset' },
          0.35,
        )
        .fromTo(
          '[data-node-in]',
          { autoAlpha: 0, scale: 0.5 },
          { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'back.out(2)', stagger: 0.08, clearProps: 'transform,opacity,visibility' },
          0.6,
        )
        .fromTo(
          '[data-node-label] > *',
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.03, clearProps: 'transform,opacity,visibility' },
          0.75,
        )
        .fromTo('[data-info-in]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, clearProps: 'transform,opacity,visibility' }, 1.1);
    },
    { scope: wrapRef },
  );

  // Al cambiar la idea mostrada, un destello recorre su filamento desde la cabeza.
  useEffect(() => {
    if (shown === null || prefersReducedMotion()) return;
    const spark = lineRefs.current[shown]?.[1];
    if (!spark) return;
    const tw = gsap.fromTo(spark, { strokeDashoffset: 0.2 }, { strokeDashoffset: -1, duration: 0.9, ease: 'power2.inOut' });
    return () => tw.kill();
  }, [shown]);

  const togglePin = useCallback((i) => setPinned((p) => (p === i ? null : i)), []);

  function onKeyDown(e) {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (e.key in keys) next = (focusIdx + keys[e.key] + COUNT) % COUNT;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = COUNT - 1;
    else if (e.key === 'Escape') {
      setPinned(null);
      return;
    }
    if (next === null) return;
    e.preventDefault();
    setFocusIdx(next);
    nodeRefs.current[next]?.focus();
  }

  return (
    <div ref={wrapRef} className={styles.wrap} data-has-focus={shown !== null ? '' : undefined}>
      <div
        ref={stageRef}
        className={styles.stage}
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
        onPointerCancel={onDragEnd}
      >
        <div className={styles.glow} aria-hidden="true" data-stage-anim="" />

        <div className={styles.bust} data-stage-anim="" role="img" aria-label={t(about.statueLabel)}>
          <Picture
            id="statue/busto"
            alt=""
            sizes="(max-width: 960px) 92vw, 680px"
            className={`${styles.poster} ${ready3d ? styles.hidden : ''}`}
          />
          <canvas ref={canvasRef} className={`${styles.canvas} ${ready3d ? styles.shown : ''}`} aria-hidden="true" />
        </div>

        <svg className={styles.lines} viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
          {ideas.map((it, i) => (
            <g key={it.id} className={`${styles.filament} ${shown === i ? styles.filamentOn : ''} ${pinned === i ? styles.filamentPinned : ''}`}>
              <path ref={(el) => ((lineRefs.current[i] ??= [])[0] = el)} d={BASE_PATHS[i]} pathLength="1" className={styles.thread} data-filament="" />
              <path ref={(el) => ((lineRefs.current[i] ??= [])[1] = el)} d={BASE_PATHS[i]} pathLength="1" className={styles.spark} />
            </g>
          ))}
        </svg>

        <div role="tablist" aria-label={t(about.orbitLabel)} className={styles.nodes} onKeyDown={onKeyDown}>
          {ideas.map((it, i) => {
            const s = SLOTS[i];
            const isPinned = pinned === i;
            return (
              <button
                key={it.id}
                ref={(el) => (nodeRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`idea-${it.id}`}
                aria-selected={isPinned}
                aria-controls="idea-info"
                tabIndex={i === focusIdx ? 0 : -1}
                className={`${styles.node} ${styles[`side_${s.side}`]} ${shown === i ? styles.on : ''} ${isPinned ? styles.pinned : ''}`}
                style={{ '--x': s.x * 100, '--y': s.y * 100 }}
                onClick={() => togglePin(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPreview(i)}
                onPointerLeave={() => setPreview(null)}
                onFocus={() => {
                  setFocusIdx(i);
                  setPreview(i);
                }}
                onBlur={() => setPreview(null)}
              >
                <span className={styles.iconWrap} data-node-in="" aria-hidden="true">
                  <span className={styles.icon}>
                    <Icon name={it.icon} size={15} />
                  </span>
                </span>
                <span className={styles.label} data-node-label="">
                  <span className={styles.num}>{pad(i + 1)}</span>
                  <span className={styles.title}>{t(it.title)}</span>
                  <span className={styles.sub}>{t(it.sub)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Zona de lectura: todas las ideas apiladas en la misma celda, sin saltos de layout. */}
      <div id="idea-info" role="tabpanel" aria-labelledby={shown !== null ? `idea-${ideas[shown].id}` : undefined} className={styles.info} data-info-in="">
        <span className={styles.stem} aria-hidden="true" />
        <div className={`${styles.infoItem} ${shown === null ? styles.infoOn : ''}`} aria-hidden={shown !== null} inert={shown !== null}>
          <span className={styles.infoKicker}>{t(about.hintKicker).replace('{n}', pad(COUNT))}</span>
          <p className={styles.hint}>{t(about.hint)}</p>
          <span className={styles.hintDots} aria-hidden="true">
            {ideas.map((it) => (
              <i key={it.id} />
            ))}
          </span>
          <span className={styles.dragHint} aria-hidden="true">
            {t(about.dragHint)}
          </span>
        </div>
        {ideas.map((it, i) => (
          <div key={it.id} className={`${styles.infoItem} ${shown === i ? styles.infoOn : ''}`} aria-hidden={shown !== i} inert={shown !== i}>
            <span className={styles.infoKicker}>
              <span className={styles.infoNum}>
                {pad(i + 1)} <span>/ {pad(COUNT)}</span>
              </span>
              <span className={styles.infoSub}>{t(it.sub)}</span>
              {pinned === i && <span className={styles.infoPin}>{t(about.pinned)}</span>}
            </span>
            <h3 className={styles.infoTitle}>
              <Icon name={it.icon} size={20} className={styles.infoIcon} />
              {t(it.title)}
            </h3>
            <p className={styles.infoText}>{t(it.detail)}</p>
            {it.link && <IdeaLink link={it.link} onOpenProject={onOpenProject} />}
          </div>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {pinned !== null ? `${t(ideas[pinned].title)}: ${t(ideas[pinned].detail)}` : ''}
      </p>
    </div>
  );
}
