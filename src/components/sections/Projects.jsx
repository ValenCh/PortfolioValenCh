import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { kinds, projectsSection as copy } from '../../data/portfolioData';
import { projects } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useViewportFit } from '../../hooks/useViewportFit';
import { gsap, useGSAP } from '../../lib/motion';
import { SHOW_PROJECT_EVENT } from '../../lib/showProject';
import { cardState, computeGeo, copiesFor, pose, ringOffset, ringStrokes, sparks, SPLIT_MIN, stepsTo } from '../projects/helix';
import Cover from '../projects/Cover';
import Icon from '../ui/Icon';
import Picture from '../ui/Picture';
import Reveal from '../ui/Reveal';
import styles from './Projects.module.css';

// Carrusel orbital: visualmente, una hélice de paneles alrededor de un
// planeta con el proyecto activo como una placa que se acerca al frente;
// funcionalmente, un carrusel. Un único cursor continuo hace girar toda la
// hélice: los paneles solo se mueven al navegar.

const N = projects.length;
const PANELS = Array.from({ length: N * copiesFor(N) }, (_, e) => ({
  e,
  i: e % N,
}));
const AUTOPLAY_MS = 7500;
const SPLIT_MQ = `(min-width: ${SPLIT_MIN}px)`;
const PLANET_EXTENT = 1.34; // = planetScene.PLANET_EXTENT (el módulo 3D se carga diferido)
const DEFAULT_GEO = computeGeo(1104, 640, true, N);
const pad = (n) => String(n).padStart(2, '0');
const plain = (s) => s.toLowerCase().replace(/[.\s]+$/, '');

function cardStyle(c) {
  return {
    transform: `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -50%) perspective(700px) rotateY(${c.rot.toFixed(1)}deg) rotate(${c.tiltZ.toFixed(1)}deg) scale(${c.scale.toFixed(3)})`,
    opacity: Number(c.opacity.toFixed(3)),
    zIndex: c.zIndex,
    '--real': c.real.toFixed(2),
    '--d': c.depth.toFixed(2),
  };
}

// Posiciones del prerender (y del primer render del cliente): idénticas en
// ambos lados; después los paneles se actualizan sin pasar por React.
const INITIAL = PANELS.map(({ e }) => {
  const c = cardState(ringOffset(e, 0, DEFAULT_GEO.m), DEFAULT_GEO);
  return { style: cardStyle(c), reachable: c.interactive && e % N !== 0 };
});

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Proyecto activo: una placa con sus capturas en el frente de la hélice y
 * su ficha editorial (en columna o debajo del escenario). Hay una por
 * proyecto, superpuestas; solo la activa es visible.
 */
function Feature({ p, i, on, onOpenProject, onToggleDetails, featureRef }) {
  const { t, language } = useLanguage();
  const status = t(p.status);
  const showStatus = plain(status) !== plain(t(p.card.badge));
  return (
    <article
      ref={featureRef}
      className={`${styles.feature} ${on ? styles.featureOn : ''}`}
      data-on={on ? '' : undefined}
      aria-roledescription={language === 'es' ? 'diapositiva' : 'slide'}
      aria-label={`${i + 1} / ${N}: ${t(p.title)}`}
      aria-hidden={!on}
      inert={!on}
      style={{ '--accent': p.theme.accent }}
    >
      <div className={styles.plate} data-plate="">
        <div className={styles.plateInner}>
          <Cover project={p} interactive={on} compact />
        </div>
      </div>

      <div className={styles.body} data-lenis-prevent="">
        <div className={styles.bodyHead}>
          <p className={styles.meta} data-feature-item="">
            {p.year} — {t(p.team ?? kinds[p.kind])}
          </p>
          <h3 className={styles.title} tabIndex={-1} data-feature-item="">
            {t(p.title)}
          </h3>
          <p className={styles.badge} data-feature-item="">
            {t(p.card.badge)}
          </p>
        </div>
        <div className={styles.bodyMain}>
          <p className={styles.tagline} data-feature-item="">
            {t(p.tagline)}
          </p>
          <ul className={styles.stack} aria-label={t(copy.stackLabel)} data-feature-item="">
            {p.card.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {showStatus && (
            <p className={styles.status} data-feature-item="">
              <span className={`${styles.statusDot} ${p.locked ? styles.statusWip : ''}`} aria-hidden="true" />
              <span className="visually-hidden">{t(copy.statusLabel)}: </span>
              {status}
            </p>
          )}
          <details className={styles.details} data-feature-item="" onToggle={onToggleDetails}>
            <summary>
              {t(p.card.detailLabel)}
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <p>{t(p.card.detail)}</p>
          </details>
          <div className={styles.cta} data-feature-item="">
            {p.locked ? (
              <p className={styles.soon}>
                <Icon name="lock" size={14} />
                <span>
                  <b>{t(copy.comingSoon)}.</b> {t(copy.lockedNote)}
                </span>
              </p>
            ) : (
              <button type="button" className={styles.explore} onClick={() => onOpenProject(p.slug)}>
                {t(copy.explore)}
                <span className={styles.exploreIcon} aria-hidden="true">
                  <Icon name="arrowRight" size={16} />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onOpenProject }) {
  const { t, language } = useLanguage();
  const { playClick } = useSoundEffects();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0); // proyecto elegido (contador, anuncios)
  const [shown, setShown] = useState(0); // placa y ficha visibles
  const [geo, setGeo] = useState(DEFAULT_GEO);
  const [measured, setMeasured] = useState(false);
  const [ready3d, setReady3d] = useState(false);
  const [autoPref, setAutoPref] = useState(null); // null = según movimiento reducido
  const autoOn = N > 1 && (autoPref ?? !reduced);

  const stageRef = useRef(null);
  const orbitRef = useRef(null);
  const canvasRef = useRef(null);
  const fillRefs = useRef([]);
  const cardRefs = useRef([]);
  const featureRefs = useRef([]);
  const runRef = useRef(null);
  const parallaxRef = useRef(null);
  const m = useRef({
    cursor: 0, // posición continua de la hélice
    target: 0, // proyecto al que se dirige (o en el que está) el carrusel
    busy: false,
    queued: null,
    geo: DEFAULT_GEO,
    visible: false,
    hover: false,
    detailsOpen: false,
    reduced: false,
    auto: false,
    elapsed: 0,
    scene: null,
    spin: 0,
    acc: 0,
    swipe: null,
  });

  // Ubica todos los paneles según el cursor (sin renders de React).
  const apply = useCallback(() => {
    const st = m.current;
    const g = st.geo;
    cardRefs.current.forEach((el, e) => {
      if (!el) return;
      const hit = el.querySelector('button');
      if (e >= g.m) {
        // Pantallas chicas: menos paneles por vuelta.
        el.style.display = 'none';
        hit.tabIndex = -1;
        el.setAttribute('aria-hidden', 'true');
        return;
      }
      const c = cardState(ringOffset(e, st.cursor, g.m), g);
      const css = cardStyle(c);
      el.style.display = '';
      el.style.transform = css.transform;
      el.style.opacity = css.opacity;
      el.style.zIndex = css.zIndex;
      el.style.setProperty('--real', css['--real']);
      el.style.setProperty('--d', css['--d']);
      el.style.pointerEvents = c.interactive ? '' : 'none';
      el.dataset.back = c.back ? '1' : '';
      const reachable = c.interactive && e % N !== st.target;
      hit.tabIndex = reachable ? 0 : -1;
      if (reachable) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
    });
  }, []);

  useEffect(() => {
    m.current.reduced = reduced;
  }, [reduced]);
  useEffect(() => {
    m.current.auto = autoOn;
    m.current.elapsed = 0;
  }, [autoOn]);

  // En escritorio, cabecera + escenario entran en una pantalla.
  useViewportFit(stageRef, `.${styles.head}`);

  // Medidas del escenario → geometría de la hélice, placa y planeta.
  useEffect(() => {
    const orbit = orbitRef.current;
    const mql = window.matchMedia(SPLIT_MQ);
    const measure = () => {
      const w = orbit.clientWidth;
      const h = orbit.clientHeight;
      if (!w || !h) return;
      const g = computeGeo(w, h, mql.matches, N);
      m.current.geo = g;
      setGeo(g);
      setMeasured(true);
      apply();
      const scene = m.current.scene;
      if (scene) {
        scene.setSize(Math.round(g.rp * PLANET_EXTENT * 2), Math.min(window.devicePixelRatio || 1, 1.5));
        scene.render();
      }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(orbit);
    mql.addEventListener('change', measure);
    const io = new IntersectionObserver(([e]) => (m.current.visible = e.isIntersecting), { rootMargin: '60px' });
    io.observe(stageRef.current);
    return () => {
      ro.disconnect();
      io.disconnect();
      mql.removeEventListener('change', measure);
    };
  }, [apply]);

  // Planeta 3D: se carga diferido cuando la sección se acerca. Sin WebGL (o
  // con ahorro de datos) queda el planeta dibujado con CSS.
  useEffect(() => {
    const st = m.current;
    if (navigator.connection?.saveData || !hasWebGL()) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const { createPlanetScene } = await import('../projects/planetScene.js');
          if (cancelled) return;
          st.scene = createPlanetScene(canvasRef.current, {
            size: Math.round(st.geo.rp * PLANET_EXTENT * 2),
            dpr: Math.min(window.devicePixelRatio || 1, 1.5),
          });
          st.scene.setSpin(st.spin);
          st.scene.render();
          setReady3d(true);
        } catch {
          /* Sin 3D: queda el planeta CSS */
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(stageRef.current);
    return () => {
      cancelled = true;
      io.disconnect();
      st.scene?.dispose();
      st.scene = null;
    };
  }, []);

  const { contextSafe } = useGSAP({ scope: stageRef });

  // Parallax muy leve de la órbita con el puntero (solo mouse).
  useEffect(() => {
    const orbit = orbitRef.current;
    parallaxRef.current = {
      x: gsap.quickTo(orbit, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(orbit, 'y', { duration: 1.2, ease: 'power3.out' }),
    };
    return () => gsap.set(orbit, { clearProps: 'transform' });
  }, []);

  // Transición espacial hacia `target`. Siempre una a la vez: lo que llega
  // mientras tanto queda en cola (solo el último pedido).
  useEffect(() => {
    runRef.current = contextSafe((target) => {
      const st = m.current;
      const from = st.target;
      const k = stepsTo(from, target, N);
      if (!k) return;
      const g = st.geo;
      const end = st.cursor + k;
      const outArt = featureRefs.current[from];
      const inArt = featureRefs.current[target];
      const outPlate = outArt.querySelector('[data-plate]');
      const inPlate = inArt.querySelector('[data-plate]');
      const outItems = outArt.querySelectorAll('[data-feature-item]');
      const inItems = inArt.querySelectorAll('[data-feature-item]');
      st.target = target;
      st.busy = true;
      setIndex(target);
      // Si el foco estaba en el panel elegido (que pasa al frente y se oculta)
      // o en la ficha saliente (que queda inerte), espera en el escenario y
      // al final pasa al título de la ficha nueva.
      const a = document.activeElement;
      const refocus = !!a && (outArt.contains(a) || cardRefs.current.some((el) => el?.contains(a)));
      if (refocus) stageRef.current.focus({ preventScroll: true });

      const done = () => {
        gsap.set([outArt, inArt], { clearProps: 'visibility,transform' });
        gsap.set([outPlate, inPlate, ...outItems, ...inItems], {
          clearProps: 'transform,opacity,visibility',
        });
        outArt.querySelectorAll('details[open]').forEach((d) => (d.open = false));
        st.detailsOpen = false;
        st.busy = false;
        st.elapsed = 0;
        apply();
        if (refocus) inArt.querySelector('h3')?.focus({ preventScroll: true });
        const q = st.queued;
        st.queued = null;
        if (q !== null && q !== st.target) runRef.current(q);
      };

      // Fuera de pantalla o con movimiento reducido: sin recorrido espacial.
      if (st.reduced || !st.visible) {
        st.cursor = end;
        apply();
        setShown(target);
        if (st.visible) {
          gsap.fromTo([inPlate, ...inItems], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'none', onComplete: done });
        } else done();
        return;
      }

      // La placa saliente se aleja hacia su estación de la hélice (a un
      // lado, más chica y girada); la entrante llega desde la opuesta.
      const p0 = pose(0, g);
      const toward = (s) => {
        const p = pose(s, g);
        const c = cardState(s, g);
        return {
          x: (p.x - p0.x) * 0.85,
          y: (p.y - p0.y) * 0.85,
          rotationY: c.rot,
          scale: Math.max((g.cardW * c.scale) / g.plateW, 0.2),
          transformPerspective: 1100,
        };
      };
      const go = toward(-Math.sign(k));
      const come = toward(Math.sign(k));
      const D = 0.82 + 0.14 * (Math.abs(k) - 1);
      const tl = gsap.timeline({ onComplete: done });
      tl.set([outArt, inArt], { visibility: 'visible' }, 0)
        .set([inPlate, ...inItems], { autoAlpha: 0 }, 0)
        // 1. La ficha se apaga y la placa activa retrocede a la hélice.
        .to(
          outItems,
          {
            autoAlpha: 0,
            y: -6,
            duration: 0.22,
            stagger: 0.012,
            ease: 'power2.in',
          },
          0,
        )
        .to(outPlate, { ...go, autoAlpha: 0, duration: 0.5, ease: 'power3.in' }, 0.04)
        // 2. Toda la hélice gira junta, en la dirección pedida.
        .to(st, { cursor: end, duration: D, ease: 'power3.inOut', onUpdate: apply }, 0.06)
        .call(() => setShown(target), null, 0.06 + D * 0.5)
        // 3. La entrante se acerca al espectador y revela su ficha.
        .fromTo(
          inPlate,
          { ...come, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            rotationY: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.62,
            ease: 'power3.out',
            immediateRender: false,
          },
          0.06 + D - 0.36,
        )
        .fromTo(
          inItems,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.035,
            ease: 'power3.out',
            immediateRender: false,
          },
          0.06 + D - 0.2,
        );
    });
  }, [contextSafe, apply]);

  const navigate = useCallback((target, source = 'user') => {
    const st = m.current;
    if (N < 2) return;
    const to = ((target % N) + N) % N;
    if (source !== 'auto') st.elapsed = 0;
    if (st.busy) {
      st.queued = to;
      return;
    }
    if (to !== st.target) runRef.current?.(to);
  }, []);

  const step = useCallback(
    (delta, source) => {
      const st = m.current;
      navigate((st.queued ?? st.target) + delta, source);
    },
    [navigate],
  );

  // Otra sección pidió mostrar un proyecto (por ejemplo, uno bloqueado).
  useEffect(() => {
    const onShow = (e) => {
      const i = projects.findIndex((p) => p.slug === e.detail);
      if (i >= 0) navigate(i);
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  }, [navigate]);

  // Un solo latido (ticker de GSAP): giro lento del planeta, autoplay y
  // avance del indicador.
  useEffect(() => {
    const stage = stageRef.current;
    const tick = (_time, deltaMs) => {
      const st = m.current;
      const dt = Math.min(deltaMs, 100) / 1000;
      // Durante una transición el planeta no se redibuja: todo el cuadro es para el recorrido.
      if (st.scene && st.visible && !st.reduced && !st.busy) {
        st.acc += dt;
        if (st.acc >= 1 / 20) {
          st.spin += st.acc * 0.035;
          st.acc = 0;
          st.scene.setSpin(st.spin);
          st.scene.render();
        }
      }
      if (st.auto) {
        const a = document.activeElement;
        const paused = !st.visible || st.busy || st.hover || st.detailsOpen || document.hidden || (stage.contains(a) && a.matches(':focus-visible')) || document.querySelector('dialog[open]');
        if (!paused) {
          st.elapsed += dt * 1000;
          if (st.elapsed >= AUTOPLAY_MS) {
            st.elapsed = 0;
            step(1, 'auto');
          }
        }
      }
      // El segmento activo se llena con el tiempo del autoplay (o queda lleno sin él).
      const fill = st.auto ? Math.min(st.elapsed / AUTOPLAY_MS, 1) : 1;
      fillRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${i === st.target ? fill.toFixed(4) : 0})`;
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [step]);

  // Entrada: el planeta aparece, la hélice se dibuja, los paneles se
  // encienden y la placa activa se acerca.
  useGSAP(
    () => {
      if (reduced) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top 72%',
          once: true,
        },
      });
      tl.fromTo(
        '[data-planet]',
        { autoAlpha: 0, scale: 0.9 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 1.3,
          ease: 'power3.out',
          clearProps: 'all',
        },
      )
        .fromTo(
          '[data-thread]',
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.5,
            ease: 'none',
            stagger: 0.008,
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          0.2,
        )
        .fromTo(
          '[data-card-inner]',
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.035,
            clearProps: 'all',
          },
          0.45,
        )
        .fromTo(
          '[data-on] [data-plate]',
          {
            autoAlpha: 0,
            scale: 0.82,
            y: 40,
            rotationX: 12,
            transformPerspective: 1100,
          },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            rotationX: 0,
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'all',
          },
          0.55,
        )
        .fromTo(
          '[data-on] [data-feature-item]',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.05,
            clearProps: 'all',
          },
          0.7,
        );
    },
    { scope: stageRef, dependencies: [reduced] },
  );

  function select(i) {
    playClick();
    navigate(i);
  }

  function onKeyDown(e) {
    if (e.target.closest('summary, a, input')) return;
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (keys[e.key]) {
      e.preventDefault();
      step(keys[e.key]);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      navigate(e.key === 'Home' ? 0 : N - 1);
    }
  }

  // Gesto horizontal en táctil: desliza entre proyectos sin bloquear el scroll vertical.
  function onPointerDown(e) {
    if (e.pointerType === 'mouse') return;
    m.current.swipe = { x: e.clientX, y: e.clientY };
    m.current.elapsed = 0;
  }
  function onPointerUp(e) {
    const start = m.current.swipe;
    m.current.swipe = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }
  function onPointerMove(e) {
    if (e.pointerType !== 'mouse' || m.current.reduced || !parallaxRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    parallaxRef.current.x(((e.clientX - r.left) / r.width - 0.5) * -14);
    parallaxRef.current.y(((e.clientY - r.top) / r.height - 0.5) * -10);
  }
  function onPointerLeave() {
    m.current.hover = false;
    parallaxRef.current?.x(0);
    parallaxRef.current?.y(0);
  }

  const onToggleDetails = useCallback((e) => {
    m.current.detailsOpen = e.currentTarget.open;
  }, []);

  const strokes = useMemo(
    () => ({
      main: ringStrokes(geo),
      echo: ringStrokes(geo, { radius: 1.12, turns: 1, lift: -geo.h * 0.03 }),
    }),
    [geo],
  );
  const dots = useMemo(() => sparks(geo), [geo]);
  const stageVars = {
    '--cx': `${geo.cx.toFixed(1)}px`,
    '--cy': `${geo.cy.toFixed(1)}px`,
    '--rp': `${geo.rp.toFixed(1)}px`,
    '--pe': `${(geo.rp * PLANET_EXTENT).toFixed(1)}px`,
    '--card-w': `${geo.cardW.toFixed(1)}px`,
    '--card-h': `${geo.cardH.toFixed(1)}px`,
    '--plate-w': `${geo.plateW.toFixed(1)}px`,
    '--plate-h': `${geo.plateH.toFixed(1)}px`,
    '--plate-y': `${geo.plateY.toFixed(1)}px`,
    '--col': `${geo.col.toFixed(1)}px`,
  };

  const current = projects[index];
  const layer = (name) => [...strokes.echo[name].map((d, j) => ({ ...d, echo: true, key: `e${j}` })), ...strokes.main[name].map((d, j) => ({ ...d, key: `m${j}` }))];

  return (
    <section id="proyectos" className={`section ${styles.section}`} aria-labelledby="projects-title">
      <Reveal className={styles.head}>
        <div>
          <span className="section-tag">{t(copy.tag)}</span>
          <h2 id="projects-title" className={`section-title ${styles.heading}`}>
            {t(copy.title)}
          </h2>
        </div>
        <p className={styles.lead}>{t(copy.lead)}</p>
      </Reveal>

      <p className="visually-hidden" aria-live={autoOn ? 'off' : 'polite'}>
        {`${t(current.title)} — ${index + 1} ${t(copy.slideOf)} ${N}`}
      </p>

      <div
        ref={stageRef}
        id="projects-stage"
        tabIndex={-1}
        className={`${styles.stage} ${measured ? styles.measured : ''}`}
        style={stageVars}
        role="region"
        aria-roledescription={language === 'es' ? 'carrusel' : 'carousel'}
        aria-label={t(copy.carouselLabel)}
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => e.pointerType === 'mouse' && (m.current.hover = true)}
        onPointerLeave={onPointerLeave}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (m.current.swipe = null)}
      >
        <div ref={orbitRef} className={styles.orbit}>
          {['back', 'front'].map((name) => (
            <svg key={name} className={`${styles.svg} ${styles[name]}`} width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true" focusable="false">
              {layer(name).map((d) => (
                <path
                  key={d.key}
                  d={d.d}
                  pathLength="1"
                  data-thread=""
                  className={`${styles.thread} ${d.echo ? styles.echo : ''} ${!d.echo && Math.abs(d.s) < 1.6 ? styles.hot : ''}`}
                  style={{ opacity: d.o }}
                />
              ))}
              {dots
                .filter((s) => s.back === (name === 'back'))
                .map((s) => (
                  <circle key={s.s} cx={s.x} cy={s.y} r={s.near ? 2 : 1.3} className={`${styles.spark} ${s.near ? styles.sparkNear : ''}`} />
                ))}
            </svg>
          ))}

          <div className={styles.planet} data-planet="" aria-hidden="true">
            <span className={styles.planetGlow} />
            <span className={`${styles.planetFallback} ${ready3d ? styles.faded : ''}`} />
            <canvas ref={canvasRef} className={`${styles.planetCanvas} ${ready3d ? styles.on : ''}`} />
          </div>

          {PANELS.map(({ e, i }) => {
            const p = projects[i];
            return (
              <div key={e} ref={(el) => (cardRefs.current[e] = el)} className={styles.card} style={INITIAL[e].style} aria-hidden={!INITIAL[e].reachable || undefined}>
                <div className={styles.cardInner} data-card-inner="" style={{ '--accent': p.theme.accent }}>
                  <span className={`${styles.thumb} ${p.locked ? styles.thumbLocked : ''}`}>
                    <Picture id={p.cover.media[0]} alt="" sizes="140px" />
                    {p.locked && <Icon name="lock" size={13} className={styles.thumbLock} />}
                  </span>
                </div>
                <span className={styles.cardLabel} aria-hidden="true">
                  {t(p.title)}
                </span>
                <button type="button" className={styles.cardHit} tabIndex={INITIAL[e].reachable ? 0 : -1} onClick={() => select(i)} aria-label={t(copy.goTo).replace('{title}', t(p.title))} />
              </div>
            );
          })}
        </div>

        <div className={styles.features}>
          {projects.map((p, i) => (
            <Feature key={p.slug} p={p} i={i} on={i === shown} onOpenProject={onOpenProject} onToggleDetails={onToggleDetails} featureRef={(el) => (featureRefs.current[i] = el)} />
          ))}
        </div>

        {N > 1 && (
          <div className={styles.nav}>
            <p className={styles.count} aria-hidden="true">
              <b>{pad(index + 1)}</b>
              <span>/ {pad(N)}</span>
            </p>
            <ul className={styles.track}>
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    aria-label={t(copy.goTo).replace('{title}', t(p.title))}
                    aria-current={i === index ? 'true' : undefined}
                    aria-controls="projects-stage"
                    onClick={() => select(i)}
                  >
                    <span className={styles.seg}>
                      <span ref={(el) => (fillRefs.current[i] = el)} className={styles.segFill} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className={styles.pause} aria-label={t(autoOn ? copy.autoplayPause : copy.autoplayPlay)} onClick={() => setAutoPref(!autoOn)}>
              <Icon name={autoOn ? 'pause' : 'play'} size={13} />
            </button>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label={t(copy.prev)} aria-controls="projects-stage" onClick={() => (playClick(), step(-1))}>
              <Icon name="arrowLeft" size={18} />
            </button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label={t(copy.next)} aria-controls="projects-stage" onClick={() => (playClick(), step(1))}>
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        )}
        <p className={styles.hint}>{t(copy.orbitHint)}</p>
      </div>
    </section>
  );
}
