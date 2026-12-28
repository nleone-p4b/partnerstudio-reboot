// BOZZE di informativa privacy e cookie. Descrivono solo ciò che il codice fa
// davvero: se cambi analytics.ts, ContactChat.tsx o send-contact-email, aggiorna
// anche qui. I dati non noti sono segnaposto **[DA COMPLETARE: ...]**, quelli
// proposti ma non confermati **[DA CONFERMARE: ...]**: finché ne resta uno, la pagina mostra l'avviso di bozza ed è noindex.
import { GA_ID } from '@/lib/analytics';

export type LegalPage = { title: string; intro: string; body: string };

export const privacy: LegalPage = {
  title: 'Informativa privacy',
  intro: 'Quali dati personali tratta questo sito, perché e con quali strumenti.',
  body: `Ultimo aggiornamento: **[DA COMPLETARE: data di pubblicazione dell'informativa]**

## Titolare del trattamento

- Titolare proposto: TRAVELZ GEN DI LEONE NICOLA **[DA CONFERMARE: NL Partner Studio è un brand della ditta individuale Travelz Gen di Leone Nicola?]**
- Sede: Via Elpidio Jenco 19, 81100 Caserta **[DA CONFERMARE: sede del titolare da indicare nell'informativa]**
- P.IVA: 04886240615
- Codice fiscale: **[DA COMPLETARE: codice fiscale, se diverso dalla P.IVA e da pubblicare]**
- Contatto privacy: info@nlpartnerstudio.it **[DA COMPLETARE: conferma che la casella esiste ed è letta, oppure altro indirizzo]**

## Richieste inviate dalla chat

La chat del sito segue domande predefinite: non usa un servizio di intelligenza artificiale. Le risposte restano nella pagina finché non premi «Conferma e invia». Solo allora vengono trasmessi:

- nome, email, azienda e ruolo
- esigenza scelta ed eventuali note
- telefono, se decidi di indicarlo

**Finalità.** Ricontattarti e preparare una proposta. Nome, email, azienda ed esigenza servono per completare la richiesta; telefono e note sono facoltativi.

**Base giuridica.** Misure precontrattuali richieste da te, art. 6, par. 1, lett. b) GDPR. **[DA COMPLETARE: conferma della base giuridica da parte di un consulente privacy]**

**Percorso dei dati.** La richiesta passa da una funzione ospitata sul backend del sito e arriva come email allo studio. Il codice del sito non la salva in un database. Nome, email e azienda compaiono nei log tecnici della funzione.

**Protezione dagli abusi.** La funzione usa l'indirizzo IP per limitare gli invii a tre al minuto. Il conteggio resta in memoria temporanea; se il limite viene superato, l'IP compare nei log tecnici.

**Conservazione.** Email ricevute: **[DA COMPLETARE: periodo di conservazione delle richieste di contatto]**. Log tecnici: **[DA COMPLETARE: periodo di conservazione dei log del backend]**.

## Email e telefono

Se ci scrivi o ci chiami ai recapiti pubblicati sul sito, trattiamo i dati che ci comunichi per risponderti.

## Statistiche di visita

Solo se accetti, usiamo Google Analytics 4 (ID ${GA_ID}) per capire quante persone visitano il sito e da dove arrivano. La base giuridica è il tuo consenso, art. 6, par. 1, lett. a) GDPR: puoi revocarlo quando vuoi da «Preferenze cookie», in fondo alla pagina.

Quello che scrivi nella chat non viene inviato dal sito a Google Analytics. Dati raccolti, cookie e funzionamento del consenso sono descritti nella Cookie policy.

## Fornitori coinvolti

- **Lovable**, con cui il sito è realizzato: hosting e backend che riceve le richieste della chat. Come ogni server web, riceve l'indirizzo IP di chi visita il sito. **[DA COMPLETARE: conferma del fornitore di hosting e backend, sua ragione sociale e area geografica dei server]**
- **Resend**: invio dell'email con la tua richiesta. **[DA COMPLETARE: verifica dell'accordo sul trattamento dei dati con Resend]**
- **Google**: casella Gmail in cui arrivano le richieste e, solo con il tuo consenso, Google Analytics. **[DA COMPLETARE: verifica dell'accordo sul trattamento dei dati per la casella Gmail]**

**Trasferimenti fuori dallo Spazio economico europeo.** Alcuni fornitori possono trattare dati fuori dallo SEE. **[DA COMPLETARE: paesi e garanzie applicate per ciascun fornitore]**

## I tuoi diritti

Puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità dei tuoi dati, e opporti al trattamento, nei casi previsti dagli articoli 15-22 del GDPR. Puoi revocare il consenso in ogni momento: la revoca non tocca i trattamenti già avvenuti. Scrivi al contatto privacy indicato sopra.

Puoi anche presentare reclamo al [Garante per la protezione dei dati personali](https://www.garanteprivacy.it).`,
};

export const cookie: LegalPage = {
  title: 'Cookie policy',
  intro: 'Cosa salva questo sito sul tuo dispositivo e cosa succede quando accetti, rifiuti o cambi idea.',
  body: `Ultimo aggiornamento: **[DA COMPLETARE: data di pubblicazione della cookie policy]**

## In breve

- Prima della tua scelta, e se rifiuti, il sito non contatta Google e non usa cookie.
- «Accetta» e «Rifiuta» hanno la stessa evidenza.
- Se accetti, usiamo solo cookie statistici di Google Analytics. Nessun cookie pubblicitario.
- Puoi cambiare idea quando vuoi da «Preferenze cookie».

## Memoria tecnica del browser

Il sito salva poche informazioni nel tuo browser per funzionare. Non sono cookie e non vengono inviate a noi.

- \`nlps-analytics-consent\` (localStorage): la tua scelta sui cookie statistici e la sua data. Vale 180 giorni, poi te la chiediamo di nuovo.
- \`studio-intro\` (sessionStorage): ricorda che hai già visto l'animazione iniziale. Dura fino alla chiusura della scheda.
- \`studio-chat-seen\` e \`studio-chat-dismissed\` (sessionStorage): ricordano se hai aperto o chiuso la chat. Durano fino alla chiusura della scheda.

## Google Analytics 4, solo con il tuo consenso

ID di misurazione: ${GA_ID}. Lo script di Google (gtag.js) viene scaricato soltanto dopo «Accetta». Da quel momento vengono usati questi cookie:

- \`_ga\`: distingue un browser dall'altro. Dura fino a 2 anni.
- \`_ga_${GA_ID.slice(2)}\`: mantiene lo stato della visita. Dura fino a 2 anni.

**Cosa viene misurato.** Pagine viste, scorrimento, clic verso altri siti, download di file e inizio o invio di un modulo, senza il testo che scrivi. Google riceve anche dati tecnici come tipo di browser, lingua, dimensione dello schermo e, come in ogni connessione, l'indirizzo IP.

**Da dove arrivi.** Google Analytics riceve la pagina di provenienza e gli eventuali parametri di campagna \`utm_*\` nell'indirizzo. Se arrivi da ChatGPT, Perplexity, Gemini, Copilot o Claude, il sito invia anche l'evento \`ai_referral\` con il parametro \`ai_source\`, che contiene solo il nome dell'assistente. Non vediamo la tua conversazione.

**Pubblicità.** I consensi pubblicitari \`ad_storage\`, \`ad_user_data\` e \`ad_personalization\` sono sempre negati. Google Signals è disattivato.

**Conservazione in Google Analytics.** **[DA COMPLETARE: periodo di conservazione dei dati impostato nella proprietà GA4]**

## Accettare, rifiutare, cambiare idea

- **Se rifiuti**, gtag.js non viene scaricato: nessuna richiesta a Google e nessun cookie.
- **Se accetti**, la scelta vale 180 giorni.
- **Se revochi** da «Preferenze cookie», il sito blocca Google Analytics, cancella i cookie Google e ricarica la pagina.

## Font

Il carattere Montserrat è ospitato nel sito: per mostrarlo non viene contattato Google Fonts.

## Titolare e contatti

Titolare, contatto e diritti sono indicati nell'Informativa privacy.`,
};

export const placeholders = (page: LegalPage) => page.body.match(/\[DA (?:COMPLETARE|CONFERMARE): [^\]]+\]/g) ?? [];
