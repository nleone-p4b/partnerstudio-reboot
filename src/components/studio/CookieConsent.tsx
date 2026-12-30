import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { choose, initAnalytics, onChoiceElsewhere, type Choice } from '@/lib/analytics';

const OPEN_EVENT = 'studio:open-cookies';

export function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const requested = useRef(false);

  useEffect(() => {
    const sync = (value: Choice | null) => { setChoice(value); setOpen(value === null); };
    sync(initAnalytics());
    const show = () => { requested.current = true; setOpen(true); panel.current?.focus(); };
    window.addEventListener(OPEN_EVENT, show);
    const unsubscribe = onChoiceElsewhere(sync);
    return () => { window.removeEventListener(OPEN_EVENT, show); unsubscribe(); };
  }, []);

  // Il focus si sposta solo se è stata la persona ad aprire il pannello.
  useEffect(() => { if (open && requested.current) panel.current?.focus(); }, [open]);

  if (!open) return null;

  const pick = (value: Choice) => { requested.current = false; setChoice(value); setOpen(false); choose(value); };

  return <section ref={panel} tabIndex={-1} className="cookie-consent" aria-labelledby="cookie-title">
    <h2 id="cookie-title">Cookie statistici</h2>
    <p>Con il tuo consenso usiamo Google Analytics per capire quante persone visitano il sito e da dove arrivano. Nessun cookie pubblicitario. Puoi cambiare idea da «Preferenze cookie».</p>
    <p><Link to="/cookie">Cookie policy</Link> · <Link to="/privacy">Informativa privacy</Link></p>
    {choice && <p>Scelta attuale: <strong>{choice === 'granted' ? 'accettati' : 'rifiutati'}</strong>.</p>}
    <div className="cookie-actions">
      <button type="button" onClick={() => pick('denied')}>Rifiuta</button>
      <button type="button" onClick={() => pick('granted')}>Accetta</button>
    </div>
  </section>;
}

export function CookiePreferences() {
  return <button type="button" className="cookie-link" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Preferenze cookie</button>;
}

export function LegalLinks() {
  return <><Link to="/privacy">Privacy</Link> · <Link to="/cookie">Cookie</Link> · <CookiePreferences/></>;
}
