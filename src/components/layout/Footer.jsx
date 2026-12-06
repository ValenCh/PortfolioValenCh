import { footer, personal } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToId } from '../../lib/motion';
import Icon from '../ui/Icon';
import styles from './Footer.module.css';

const year = import.meta.env.VITE_BUILD_YEAR ?? '2026';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>
        © {year} {personal.name} · {t(footer.rights)}
      </p>
      <div className={styles.right}>
        <a href={personal.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <Icon name="github" size={18} />
        </a>
        <a href={personal.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <Icon name="linkedin" size={18} />
        </a>
        <span className={styles.version} translate="no">
          {footer.version}
        </span>
        <a
          href="#top"
          className={styles.top}
          onClick={(e) => {
            e.preventDefault();
            scrollToId('top');
          }}
        >
          <Icon name="arrowUp" size={16} />
          <span className="visually-hidden">{t(footer.top)}</span>
        </a>
      </div>
    </footer>
  );
}
