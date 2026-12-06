// Marca un bloque para el revelado al hacer scroll (ver lib/motion.js).
export default function Reveal({ as: Tag = 'div', delay, children, ...rest }) {
  return (
    <Tag data-reveal="" data-reveal-delay={delay} {...rest}>
      {children}
    </Tag>
  );
}
