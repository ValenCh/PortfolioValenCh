import { useMemo, useState } from 'react';
import { contact, nav, personal, projectsSection, ui } from '../../data/portfolioData';
import { projects } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useDialog } from '../../hooks/useDialog';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { scrollToId } from '../../lib/motion';
import Icon from '../ui/Icon';
import styles from './CommandPalette.module.css';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Se monta solo mientras está abierto (carga diferida desde App). */
export default function CommandPalette({ onClose, onOpenProject }) {
  const { t, toggleLanguage } = useLanguage();
  const { muted, toggleMuted } = useSoundEffects();
  const ref = useDialog(true, onClose);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [note, setNote] = useState('');

  const items = useMemo(() => {
    const list = [
      ...nav.map((n) => ({ id: `s-${n.id}`, group: 'sections', label: t(n.label), icon: 'arrowRight', run: () => scrollToId(n.id) })),
      ...projects.map((p) => ({ id: `p-${p.slug}`, group: 'projects', label: t(p.title), hint: p.locked ? t(projectsSection.comingSoon) : p.year, icon: p.locked ? 'lock' : 'code', run: () => onOpenProject(p.slug) })),
      { id: 'a-lang', group: 'actions', label: t(ui.switchLang), icon: 'globe', run: toggleLanguage },
      {
        id: 'a-sound',
        group: 'actions',
        label: t(muted ? { es: 'Activar sonido', en: 'Unmute sound' } : { es: 'Silenciar sonido', en: 'Mute sound' }),
        icon: 'spark',
        run: toggleMuted,
      },
      {
        id: 'a-copy',
        group: 'actions',
        label: t(contact.copy),
        hint: personal.email,
        icon: 'copy',
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personal.email);
            setNote(t(contact.copied));
          } catch {
            setNote(personal.email);
          }
        },
      },
      { id: 'a-gh', group: 'actions', label: 'GitHub', hint: personal.github.label, icon: 'github', run: () => window.open(personal.github.url, '_blank', 'noopener') },
      { id: 'a-li', group: 'actions', label: 'LinkedIn', hint: personal.linkedin.label, icon: 'linkedin', run: () => window.open(personal.linkedin.url, '_blank', 'noopener') },
    ];
    const q = normalize(query.trim());
    return q ? list.filter((i) => normalize(`${i.label} ${i.hint ?? ''}`).includes(q)) : list;
  }, [query, t, toggleLanguage, onOpenProject, muted, toggleMuted]);

  const active = Math.min(cursor, items.length - 1);

  function run(item) {
    if (!item) return;
    if (!item.keepOpen) onClose();
    // Deja que el diálogo se cierre y devuelva el scroll antes de navegar.
    requestAnimationFrame(() => item.run());
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => (Math.min(c, items.length - 1) + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => (Math.min(c, items.length - 1) - 1 + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(items[active]);
    }
  }

  let lastGroup = null;
  return (
    <dialog ref={ref} className={styles.dialog} aria-label={t(ui.paletteTitle)} data-lenis-prevent="">
      <div className={styles.box}>
        <div className={styles.search}>
          <Icon name="search" size={18} />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items[active] ? `pal-${items[active].id}` : undefined}
            aria-autocomplete="list"
            aria-label={t(ui.paletteTitle)}
            placeholder={t(ui.palettePh)}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" className={styles.esc} onClick={onClose}>
            ESC
          </button>
        </div>
        <ul id="palette-list" role="listbox" className={styles.list} aria-label={t(ui.paletteTitle)}>
          {items.length === 0 && <li className={styles.empty}>{t(ui.paletteEmpty)}</li>}
          {items.map((item, i) => {
            const header = item.group !== lastGroup ? t(ui.paletteGroups[item.group]) : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && (
                  <span className={styles.group} aria-hidden="true">
                    {header}
                  </span>
                )}
                <div
                  id={`pal-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  className={styles.item}
                  onPointerMove={() => setCursor(i)}
                  onClick={() => run(item)}
                >
                  <Icon name={item.icon} size={16} />
                  <span className={styles.label}>{item.label}</span>
                  {item.hint && <span className={styles.hint}>{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        <p className={styles.note} aria-live="polite">
          {note}
        </p>
      </div>
    </dialog>
  );
}
