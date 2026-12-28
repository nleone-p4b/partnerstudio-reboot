import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const GA = 'G-KW543QH0PK';
const KEY = 'nlps-analytics-consent';
const w = window as unknown as Record<string, unknown>;
const googleScripts = () => document.querySelectorAll('script[src*="google"]');
const calls = () => ((w.dataLayer as IArguments[] | undefined) ?? []).map(args => Array.from(args));
const events = (name: string) => calls().filter(c => c[0] === 'event' && c[1] === name).map(c => c[2]);
const setReferrer = (value: string) => Object.defineProperty(document, 'referrer', { value, configurable: true });
// Ogni test simula un caricamento di pagina: stato del modulo azzerato.
const load = async () => { vi.resetModules(); return import('../lib/analytics'); };
const save = (choice: string, at = Date.now()) => localStorage.setItem(KEY, JSON.stringify({ choice, at }));

beforeEach(() => {
  localStorage.clear();
  delete w.dataLayer; delete w[`ga-disable-${GA}`];
  googleScripts().forEach(s => s.remove());
  document.cookie.split(';').forEach(c => { document.cookie = `${c.split('=')[0].trim()}=; max-age=0; path=/`; });
  window.history.replaceState({}, '', '/');
  setReferrer('');
});

describe('Consenso GA4', () => {
  it('non chiama Google prima della scelta, dopo il rifiuto o con consenso scaduto', async () => {
    const reload = vi.fn();
    let ga = await load();
    expect(ga.initAnalytics()).toBeNull();
    ga.choose('denied', reload);
    ga = await load();
    expect(ga.initAnalytics()).toBe('denied');
    save('granted', Date.now() - 181 * 864e5);
    expect(ga.initAnalytics()).toBeNull();
    expect(googleScripts()).toHaveLength(0);
    expect(w.dataLayer).toBeUndefined();
    expect(reload).not.toHaveBeenCalled();
  });

  it('dopo il consenso carica gtag una volta, con segnali pubblicitari spenti', async () => {
    const ga = await load();
    ga.choose('granted'); ga.choose('granted');
    expect(googleScripts()).toHaveLength(1);
    expect(calls().find(c => c[0] === 'consent')?.[2]).toEqual({ analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    expect(calls().find(c => c[0] === 'config')?.[2]).toMatchObject({ allow_google_signals: false, allow_ad_personalization_signals: false });
    // La pagina corrente la invia GA: un page_view manuale la raddoppierebbe.
    expect(events('page_view')).toHaveLength(0);
    expect((await load()).readChoice()).toBe('granted');
  });

  it('la revoca blocca GA, cancella i suoi cookie e ricarica', async () => {
    const ga = await load(); const reload = vi.fn();
    ga.choose('granted');
    document.cookie = '_ga=1; path=/'; document.cookie = `_ga_KW543QH0PK=1; path=/`; document.cookie = 'altro=1; path=/';
    ga.choose('denied', reload);
    expect(document.cookie).toBe('altro=1');
    expect(w[`ga-disable-${GA}`]).toBe(true);
    expect(reload).toHaveBeenCalledOnce();
  });
});

describe('Provenienza AI', () => {
  it('conserva la provenienza anche se il consenso arriva dopo un cambio pagina', async () => {
    setReferrer('https://chatgpt.com/');
    window.history.replaceState({}, '', '/?utm_source=chatgpt.com');
    const ga = await load();
    ga.initAnalytics();
    window.history.pushState({}, '', '/blog');
    ga.choose('granted');
    expect(window.location.pathname + window.location.search).toBe('/blog?utm_source=chatgpt.com');
    expect(events('page_view')).toHaveLength(0);
    expect(events('ai_referral')).toEqual([expect.objectContaining({ ai_source: 'chatgpt' })]);
  });

  it('riconosce gli assistenti e ignora il resto', async () => {
    const { aiSource } = await load();
    const home = 'https://nlpartnerstudio.it/';
    expect(aiSource(home, 'https://www.perplexity.ai/')).toBe('perplexity');
    expect(aiSource(home, 'https://gemini.google.com/')).toBe('gemini');
    expect(aiSource(home, 'https://copilot.microsoft.com/')).toBe('copilot');
    expect(aiSource(`${home}?utm_source=chatgpt.com`, '')).toBe('chatgpt');
    expect(aiSource(home, 'https://www.google.com/')).toBeNull();
    expect(aiSource(home, 'https://notchatgpt.com/')).toBeNull();
    expect(aiSource(`${home}?utm_source=newsletter`, '')).toBeNull();
  });
});

it('il banner sparisce dopo la scelta e si riapre da Preferenze cookie', async () => {
  vi.resetModules();
  const { CookieConsent, CookiePreferences } = await import('../components/studio/CookieConsent');
  render(<MemoryRouter><CookieConsent/><CookiePreferences/></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Cookie policy' })).toHaveAttribute('href', '/cookie');
  expect(screen.getByRole('link', { name: 'Informativa privacy' })).toHaveAttribute('href', '/privacy');
  fireEvent.click(screen.getByRole('button', { name: 'Rifiuta' }));
  expect(screen.queryByRole('button', { name: 'Accetta' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Preferenze cookie' }));
  expect(screen.getByText('rifiutati')).toBeInTheDocument();
  expect(googleScripts()).toHaveLength(0);
});
