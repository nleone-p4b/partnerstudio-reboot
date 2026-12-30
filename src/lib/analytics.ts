/**
 * Google Analytics 4, solo con consenso.
 *
 * Finché la persona non accetta, gtag.js non viene scaricato: nessuna richiesta
 * a Google, nessun cookie, nessun ping "cookieless".
 */
export const GA_ID = 'G-KW543QH0PK';
export const CONSENT_KEY = 'nlps-analytics-consent';
/** Dopo sei mesi la scelta scade e viene chiesta di nuovo. */
const CONSENT_TTL = 180 * 24 * 60 * 60 * 1000;

export type Choice = 'granted' | 'denied';

type AnalyticsWindow = Window & { dataLayer?: unknown[] } & Record<`ga-disable-${string}`, boolean | undefined>;
const win = window as unknown as AnalyticsWindow;

/**
 * Pagina di arrivo e referrer, letti subito e tenuti solo in memoria: se il
 * consenso arriva dopo un cambio pagina, la provenienza (referrer e utm) è salva.
 */
const landing = { url: window.location.href, referrer: document.referrer };

const AI_SOURCES: Record<string, string[]> = {
  chatgpt: ['chatgpt.com', 'chat.openai.com'],
  perplexity: ['perplexity.ai'],
  gemini: ['gemini.google.com', 'bard.google.com'],
  copilot: ['copilot.microsoft.com', 'copilot.com', 'copilot.cloud.microsoft'],
  claude: ['claude.ai'],
};

function hostOf(value: string): string {
  try { return new URL(value.includes('://') ? value : `https://${value}`).hostname.toLowerCase(); } catch { return ''; }
}

/** Riconosce l'assistente AI da utm_source (ChatGPT lo aggiunge da sé) o dal referrer. */
export function aiSource(url: string, referrer: string): string | null {
  let utm = '';
  try { utm = (new URL(url).searchParams.get('utm_source') ?? '').trim().toLowerCase(); } catch { /* url non valido */ }
  if (Object.keys(AI_SOURCES).includes(utm)) return utm;
  for (const host of [hostOf(utm), hostOf(referrer)]) {
    if (!host) continue;
    for (const [name, domains] of Object.entries(AI_SOURCES)) {
      if (domains.some(domain => host === domain || host.endsWith(`.${domain}`))) return name;
    }
  }
  return null;
}

/**
 * GA legge la campagna dall'indirizzo al primo invio. Se la persona ha cambiato
 * pagina prima di accettare, gli utm di arrivo si sono persi: li rimettiamo.
 */
function restoreCampaign() {
  const current = new URL(window.location.href);
  new URL(landing.url).searchParams.forEach((value, key) => {
    if (key.startsWith('utm_') && !current.searchParams.has(key)) current.searchParams.set(key, value);
  });
  // history.state va conservato: lo usa react-router.
  if (current.href !== window.location.href) window.history.replaceState(window.history.state, '', current);
}

export function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null');
    if (saved?.choice !== 'granted' && saved?.choice !== 'denied') return null;
    if (typeof saved.at !== 'number' || Date.now() - saved.at > CONSENT_TTL) return null;
    return saved.choice;
  } catch { return null; }
}

function saveChoice(choice: Choice) {
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() })); } catch { /* storage bloccato: la scelta vale per questa pagina */ }
}

function clearGoogleCookies() {
  const parts = window.location.hostname.split('.');
  // GA scrive sul dominio più alto possibile: si prova ogni livello.
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
}

let started = false;

function start() {
  win[`ga-disable-${GA_ID}`] = false;
  if (started) return;
  started = true;
  restoreCampaign();

  const dataLayer = (win.dataLayer = win.dataLayer ?? []);
  // gtag.js riconosce solo l'oggetto `arguments`, non un array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  }

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  // Le visualizzazioni di pagina le invia GA: la prima al caricamento, i cambi pagina
  // con la "misurazione avanzata" (cronologia del browser). Inviarle anche da qui
  // le raddoppierebbe.
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const source = aiSource(landing.url, landing.referrer);
  if (source) gtag('event', 'ai_referral', { ai_source: source });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stop() {
  // Blocca ogni invio di gtag.js, anche quello che partirebbe alla chiusura della pagina.
  win[`ga-disable-${GA_ID}`] = true;
  clearGoogleCookies();
}

/** All'avvio: riparte solo se c'è un consenso valido, altrimenti ripulisce. */
export function initAnalytics(): Choice | null {
  const choice = readChoice();
  if (choice === 'granted') start(); else stop();
  return choice;
}

export function choose(choice: Choice, reload: () => void = () => window.location.reload()) {
  saveChoice(choice);
  if (choice === 'granted') { start(); return; }
  stop();
  // Revoca: si ricarica perché gtag.js, già in memoria, sparisca del tutto.
  if (started) reload();
}

/** Una scelta fatta in un'altra scheda vale anche qui. */
export function onChoiceElsewhere(callback: (choice: Choice | null) => void) {
  const listener = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) callback(initAnalytics());
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}
