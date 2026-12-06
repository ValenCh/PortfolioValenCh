// reCAPTCHA v2 (casilla "No soy un robot") para el formulario de contacto.
// EmailJS valida el token del lado del servidor con la clave secreta, que solo
// vive en el panel de EmailJS. Acá solo se usa la clave del sitio, que es pública.
export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';

let loading = null;

/** Descarga el script de Google una sola vez y resuelve con `window.grecaptcha`. */
export function loadRecaptcha(lang = 'es') {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const callback = '__vchRecaptchaReady';
    window[callback] = () => {
      delete window[callback];
      resolve(window.grecaptcha);
    };
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=explicit&onload=${callback}&hl=${lang}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      loading = null; // permite reintentar si falló la red
      script.remove();
      reject(new Error('reCAPTCHA no se pudo cargar'));
    };
    document.head.appendChild(script);
  });
  return loading;
}
