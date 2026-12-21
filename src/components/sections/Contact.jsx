import { useEffect, useRef, useState } from 'react';
import { RECAPTCHA_SITE_KEY, loadRecaptcha } from '../../lib/recaptcha';
import { contact as copy, personal } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SpotlightCard from '../ui/SpotlightCard';
import { warmSpotlight } from '../ui/spotlight';
import styles from './Contact.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 30_000;
// La espera entre envíos sobrevive a una recarga. Es solo una barrera de
// cortesía: el límite real se configura en el panel de EmailJS.
const COOLDOWN_KEY = 'vch-contact-last';

function readLastSent() {
  try {
    return Number(window.localStorage.getItem(COOLDOWN_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveLastSent(time) {
  try {
    window.localStorage.setItem(COOLDOWN_KEY, String(time));
  } catch {
    /* localStorage no disponible: queda solo la espera en memoria */
  }
}

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'name';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'email';
  if (values.message.trim().length < 10) errors.message = 'message';
  return errors;
}

export default function Contact() {
  const { t, language } = useLanguage();
  const form = useRef(null);
  const lastSent = useRef(0);
  const captchaBox = useRef(null);
  const widgetId = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | wait | captcha
  const [captcha, setCaptcha] = useState(RECAPTCHA_SITE_KEY ? 'loading' : 'off'); // off | loading | ready | failed
  const [copied, setCopied] = useState(false);

  const f = copy.form;

  // reCAPTCHA: el script de Google se descarga recién cuando el formulario se
  // acerca a la pantalla, para no pesar en la carga inicial del sitio.
  const langRef = useRef(language);
  useEffect(() => {
    langRef.current = language;
  }, [language]);
  useEffect(() => {
    const box = captchaBox.current;
    if (!RECAPTCHA_SITE_KEY || !box) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        io.disconnect();
        loadRecaptcha(langRef.current)
          .then((grecaptcha) => {
            if (cancelled || widgetId.current !== null) return;
            widgetId.current = grecaptcha.render(box, {
              sitekey: RECAPTCHA_SITE_KEY,
              theme: 'dark',
              callback: () => setStatus((s) => (s === 'captcha' ? 'idle' : s)),
            });
            setCaptcha('ready');
          })
          .catch(() => !cancelled && setCaptcha('failed'));
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(box);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  function resetCaptcha() {
    if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
  }

  function update(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current.elements[first].focus();
      return;
    }
    // Campo trampa: si un bot lo completa, se descarta en silencio.
    if (form.current.elements.website.value) {
      setStatus('sent');
      return;
    }
    if (Date.now() - Math.max(lastSent.current, readLastSent()) < COOLDOWN_MS) {
      setStatus('wait');
      return;
    }
    // Sin el token de la casilla, EmailJS rechazaría el envío.
    if (captcha !== 'off' && !(widgetId.current !== null && window.grecaptcha?.getResponse(widgetId.current))) {
      setStatus('captcha');
      return;
    }
    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      lastSent.current = Date.now();
      saveLastSent(lastSent.current);
      setStatus('sent');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      // Cada token sirve una sola vez: se pide marcar de nuevo para el próximo envío.
      resetCaptcha();
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* sin permiso de portapapeles: el enlace mailto sigue disponible */
    }
  }

  const field = (name, label, placeholder, props = {}) => {
    const Tag = name === 'message' ? 'textarea' : 'input';
    const err = errors[name];
    return (
      <div className={styles.field}>
        <label htmlFor={`c-${name}`}>{t(label)}</label>
        <div className={styles.control}>
          {name === 'email' && <Icon name="mail" size={18} className={styles.fieldIcon} />}
          <Tag
            id={`c-${name}`}
            name={name}
            value={values[name]}
            onChange={update}
            placeholder={t(placeholder)}
            aria-invalid={err ? 'true' : undefined}
            aria-describedby={err ? `c-${name}-err` : undefined}
            className={name === 'email' ? styles.withIcon : undefined}
            {...props}
          />
        </div>
        {err && (
          <p id={`c-${name}-err`} className={styles.error}>
            {t(f.errors[err])}
          </p>
        )}
      </div>
    );
  };

  const statusText = { sent: f.success, error: f.error, wait: f.wait, captcha: f.captcha }[status];
  const isError = status === 'error' || status === 'wait' || status === 'captcha';

  return (
    <section id="contacto" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <Reveal className={styles.intro}>
        <span className="section-tag">{t(copy.tag)}</span>
        <h2 id="contact-title" className={styles.title}>
          {t(copy.title)}
        </h2>
        <p className={styles.lead}>{t(copy.intro)}</p>

        <ul className={styles.channels}>
          <li className={styles.email}>
            <a href={`mailto:${personal.email}`}>
              <Icon name="mail" size={20} className="accent" />
              <span>{personal.email}</span>
            </a>
            <button type="button" className={styles.copy} onClick={copyEmail} aria-label={t(copy.copy)}>
              <Icon name={copied ? 'check' : 'copy'} size={16} />
            </button>
            <span className={styles.copied} aria-live="polite">
              {copied ? t(copy.copied) : ''}
            </span>
          </li>
          <li>
            <a href={personal.github.url} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} />
              <span>{personal.github.label}</span>
            </a>
          </li>
          <li>
            <a href={personal.linkedin.url} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={18} />
              <span>{personal.linkedin.label}</span>
            </a>
          </li>
        </ul>
      </Reveal>

      <Reveal delay={0.1} className={styles.cardCol}>
        <SpotlightCard {...warmSpotlight} className={styles.card}>
        <form ref={form} onSubmit={onSubmit} noValidate className={styles.form}>
          {field('name', f.name, f.namePh, { type: 'text', autoComplete: 'name', maxLength: 80 })}
          {field('email', f.email, f.emailPh, { type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: 120, spellCheck: false, autoCapitalize: 'none' })}
          {field('message', f.message, f.messagePh, { rows: 5, maxLength: 2000 })}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {captcha !== 'off' && (
            <div className={styles.captcha}>
              {/* Google inserta acá el widget y el campo g-recaptcha-response que lee EmailJS. */}
              <div ref={captchaBox} className={styles.captchaBox} />
              {captcha === 'loading' && <p className={styles.captchaNote}>{t(f.captchaLoading)}</p>}
              {captcha === 'failed' && <p className={`${styles.captchaNote} ${styles.statusErr}`}>{t(f.captchaFailed)}</p>}
            </div>
          )}
          <div className={styles.footer}>
            <p role="status" className={`${styles.status} ${isError ? styles.statusErr : ''}`}>
              {statusText ? t(statusText) : ''}
            </p>
            <button type="submit" className={styles.submit} disabled={status === 'sending'}>
              {status === 'sending' ? t(f.sending) : t(f.send)} <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </form>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
