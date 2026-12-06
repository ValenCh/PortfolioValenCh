import { about, hero, personal } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import Statue from '../about/Statue';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import styles from './About.module.css';

export default function About({ onOpenProject }) {
  const { t } = useLanguage();
  const [lead, accent] = t(about.title);
  return (
    <section id="sobre-mi" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={styles.text}>
        <Reveal>
          <span className="section-tag">{t(about.tag)}</span>
          <h2 id="about-title" className={styles.title}>
            {lead} <span className="accent">{accent}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className={styles.copy}>
          <p className={styles.lead}>{t(about.lead)}</p>
          <p className={styles.body}>{t(about.body)}</p>
        </Reveal>
        <Reveal delay={0.14} className={styles.ctas}>
          <Button to="experiencia">
            {t(about.ctaMore)} <Icon name="arrowRight" size={16} />
          </Button>
          <Button to="proyectos" variant="secondary">
            {t(about.ctaProjects)}
          </Button>
        </Reveal>
        <Reveal delay={0.2} as="ul" className={styles.meta}>
          {personal.available && (
            <li>
              <span className={styles.ok} aria-hidden="true" />
              {t(hero.available)}
            </li>
          )}
          <li>
            <Icon name="pin" size={15} className="accent" />
            {t(personal.location)}
          </li>
        </Reveal>
      </div>

      <div className={styles.visual}>
        <Statue onOpenProject={onOpenProject} />
      </div>
    </section>
  );
}
