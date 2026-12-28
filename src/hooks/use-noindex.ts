import { useEffect } from 'react';

/** Tiene la pagina fuori dai motori di ricerca finché è attivo. */
export function useNoIndex(active: boolean) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="robots"]');
    if (!active || !meta) return;
    const previous = meta.getAttribute('content') ?? '';
    meta.setAttribute('content', 'noindex, follow');
    return () => meta.setAttribute('content', previous);
  }, [active]);
}
