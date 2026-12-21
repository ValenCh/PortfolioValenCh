import { hero, personal } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import styles from './Hero.module.css';

// Hero con el aspecto y la entrada de la v2: el nombre sube desde una máscara,
// el resto aparece en cascada y las tecnologías "saltan" una por una.
// La animación es CSS: corre desde el primer pintado del HTML prerenderizado.
export default function Hero() {
  const { t } = useLanguage();
  const chips = t(hero.chips);

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.radialGlow} aria-hidden="true" />
      <div className={styles.radialGlow2} aria-hidden="true" />

      <div className={styles.content}>
        {personal.available && (
          <div className={`${styles.badgeWrap} ${styles.fadeUp}`} style={{ '--d': 0 }}>
            <span className={styles.badge}>
              <span className={styles.pulse} aria-hidden="true" />
              {t(hero.available)}
            </span>
          </div>
        )}

        <div className={styles.headingMask}>
          <p className={`${styles.headingPre} ${styles.reveal}`} style={{ '--d': 1 }}>
            {t(hero.greeting)}
          </p>
        </div>
        <div className={styles.headingMask}>
          <h1 id="hero-title" className={`${styles.heading} ${styles.reveal}`} style={{ '--d': 2 }} translate="no">
            {personal.name}
          </h1>
        </div>

        <p className={`${styles.sub} ${styles.fadeUp}`} style={{ '--d': 3 }}>
          {t(hero.tagline)}
        </p>

        <div className={`${styles.actions} ${styles.fadeUp}`} style={{ '--d': 4 }}>
          <Button to="proyectos" className={styles.btnPrimary}>
            {t(hero.ctaProjects)} →
          </Button>
          <Button to="contacto" variant="secondary" className={styles.btnOutline}>
            {t(hero.ctaContact)}
          </Button>
        </div>

        <ul className={styles.chips} aria-label={t({ es: 'Tecnologías', en: 'Technologies' })}>
          {chips.map((chip, i) => (
            <li key={chip} className={styles.chip} style={{ '--c': i }}>
              {chip}
            </li>
          ))}
        </ul>

        <div className={`${styles.scrollHint} ${styles.fadeUp}`} style={{ '--d': 6 }} aria-hidden="true">
          <div className={styles.scrollLine} />
          <span>{t(hero.scroll)}</span>
        </div>
      </div>
    </section>
  );
}
