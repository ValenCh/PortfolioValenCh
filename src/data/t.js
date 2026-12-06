// Resuelve un valor traducible: { es, en } → string del idioma pedido.
// Los valores invariantes (string, número, null) se devuelven tal cual.
export function t(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('es' in value || 'en' in value)) {
    return value[lang] ?? value.es;
  }
  return value;
}
