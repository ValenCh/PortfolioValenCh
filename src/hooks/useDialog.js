import { useEffect, useRef } from 'react';
import { lockScroll } from '../lib/motion';

/**
 * Comportamiento común de los diálogos modales construidos con <dialog>:
 * showModal() da foco atrapado, Escape y fondo inerte de forma nativa.
 * Acá se suma el bloqueo del scroll (también de Lenis) y el retorno del foco.
 */
export function useDialog(open, onClose) {
  const ref = useRef(null);
  const returnTo = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnTo.current = document.activeElement;
      dialog.showModal();
      lockScroll(true);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      lockScroll(false);
      const target = returnTo.current;
      if (target && document.contains(target)) target.focus({ preventScroll: true });
      onClose();
    };
    const handleCancel = (e) => {
      e.preventDefault();
      onClose();
    };
    const handleClick = (e) => {
      if (e.target === dialog) onClose();
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('click', handleClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose]);

  // Si el componente se desmonta con el diálogo abierto, devuelve scroll y foco.
  useEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) {
        lockScroll(false);
        const target = returnTo.current;
        if (target && document.contains(target)) target.focus({ preventScroll: true });
      }
    };
  }, []);

  return ref;
}
