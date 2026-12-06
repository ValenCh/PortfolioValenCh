import { scrollToId } from '../../lib/motion';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import styles from './Button.module.css';

/**
 * Botón en cápsula del sistema. Con `to="seccion"` es un enlace a #seccion
 * que desplaza con Lenis; con `href` es un enlace normal; si no, un <button>.
 */
export default function Button({ variant = 'primary', size = 'md', to, href, children, className = '', onClick: handler, ...rest }) {
  const { playClick } = useSoundEffects();
  // Como en la v2, cada botón hace un clic suave (salvo que el sonido esté silenciado).
  const onClick = (e) => {
    playClick();
    handler?.(e);
  };
  const cls = `${styles.btn} ${styles[variant]} ${styles[size]} ${className}`;
  if (to) {
    return (
      <a
        href={`#${to}`}
        className={cls}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          onClick(e);
          scrollToId(to);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
