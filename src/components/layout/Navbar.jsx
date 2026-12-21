import { useEffect, useRef, useState } from 'react';
import { nav, ui } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { scrollToId } from '../../lib/motion';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

const ids = nav.map((n) => n.id);

function SpeakerIcon({ muted }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      {muted ? (
        <>
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M18.36 5.64a9 9 0 0 1 0 12.72" />
        </>
      )}
    </svg>
  );
}

function LangSwitch() {
  const { language, setLanguage, t } = useLanguage();
  const { playClick } = useSoundEffects();
  return (
    <div className={styles.langSwitch} role="group" aria-label={t(ui.langGroup)}>
      {['es', 'en'].map((code, i) => (
        <span key={code} className={styles.langItem}>
          {i > 0 && (
            <span className={styles.langDivider} aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            lang={code}
            aria-pressed={language === code}
            className={`${styles.langBtn} ${language === code ? styles.langBtnActive : ''}`}
            onClick={() => {
              if (code === language) return;
              playClick();
              setLanguage(code);
            }}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

/**
 * Header de la v2: isla flotante transparente que toma fondo y desenfoque
 * al hacer scroll, con una "píldora" que sigue al enlace bajo el cursor.
 */
export default function Navbar({ onOpenPalette }) {
  const { t } = useLanguage();
  const { playClick, muted, toggleMuted } = useSoundEffects();
  const active = useScrollSpy(ids);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pill, setPill] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menú móvil: se cierra con Escape o al tocar fuera.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const onDown = (e) => !headerRef.current?.contains(e.target) && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menuOpen]);

  function go(e, id) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    playClick();
    setMenuOpen(false);
    scrollToId(id);
  }

  function movePill(e) {
    const el = e.currentTarget;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }

  const muteLabel = t(muted ? { es: 'Activar sonido', en: 'Unmute sound' } : { es: 'Silenciar sonido', en: 'Mute sound' });

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={`${styles.island} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
        <a href="#top" className={styles.logo} onClick={(e) => go(e, 'top')} translate="no">
          VCh<span className={styles.dot}>.</span>
          <span className="visually-hidden"> — Valentino Chiappini</span>
        </a>

        <nav className={styles.nav} aria-label={t(ui.navLabel)}>
          <div className={styles.linksWrap} onPointerLeave={() => setPill(null)}>
          <span
            className={styles.pill}
            aria-hidden="true"
            style={pill ? { transform: `translateX(${pill.left}px)`, width: pill.width, opacity: 1 } : { opacity: 0 }}
          />
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`${styles.link} ${active === item.id ? styles.linkActive : ''}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onPointerEnter={movePill}
                  onFocus={movePill}
                  onBlur={() => setPill(null)}
                  onClick={(e) => go(e, item.id)}
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
          </div>
        </nav>

        <div className={styles.tools}>
          <LangSwitch />
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => {
              playClick();
              toggleMuted();
            }}
            aria-label={muteLabel}
            aria-pressed={muted}
            title={muteLabel}
          >
            <SpeakerIcon muted={muted} />
          </button>
          <button
            type="button"
            className={styles.paletteBadge}
            onClick={() => {
              playClick();
              onOpenPalette?.();
            }}
            aria-keyshortcuts="Control+K Meta+K"
            title={t(ui.palette)}
          >
            <span aria-hidden="true">⌘K</span>
            <span className="visually-hidden">{t(ui.palette)}</span>
          </button>
        </div>

        <div className={styles.cta}>
          <Button to="contacto" className={styles.ctaBtn}>
            {t(ui.cta)}
          </Button>
        </div>

        <button
          type="button"
          className={styles.burger}
          onClick={() => {
            playClick();
            setMenuOpen((v) => !v);
          }}
          aria-label={t(menuOpen ? ui.menuClose : ui.menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className={styles.mobile}>
          <nav aria-label={t(ui.navLabel)}>
            {nav.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={styles.mobileLink}
                style={{ '--i': i }}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(e) => go(e, item.id)}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
          <div className={styles.mobileTools}>
            <LangSwitch />
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => {
                playClick();
                toggleMuted();
              }}
              aria-label={muteLabel}
              aria-pressed={muted}
            >
              <SpeakerIcon muted={muted} />
            </button>
          </div>
          <div className={styles.mobileCta} style={{ '--i': nav.length }}>
            <Button href="#contacto" className={styles.ctaBtn} onClick={(e) => go(e, 'contacto')}>
              {t(ui.cta)}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
