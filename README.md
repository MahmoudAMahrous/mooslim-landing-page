# mOOslim — landing page pre-lancio

Landing statica (HTML/CSS/JS vanilla) per raccogliere iscritti a due waitlist separate: **user** (cerca un professionista) e **provider** (offre servizi).

Nessun framework, nessuna dipendenza npm a **runtime**, nessun cookie/tracker attivo. I tool in `tools/` e `devDependencies` servono solo in sviluppo.

## Avvio in locale

```bash
python3 -m http.server 8080
# oppure: npx --yes serve -l 8080
```

Apri [http://localhost:8080](http://localhost:8080).

Con endpoint vuoti e `DEV_MODE: true` in `js/config.js`, l’invio simula il successo solo su `localhost` / `file://`. In console vedi attribution e payload sample dei due form (anche con `?utm_source=instagram&utm_medium=bio&utm_campaign=waitlist-prelancio`).

## Configurazione

`js/config.js`:

```js
window.MOOSLIM_CONFIG = {
  FORM_ENDPOINT_USER: "",
  FORM_ENDPOINT_PROVIDER: "",
  USE_NETLIFY_FORMS: true,
  CONTACT_EMAIL: "contatto@mooslim.app",
  SITE_URL: "https://mooslim.app",
  INSTAGRAM_URL: "https://www.instagram.com/mooslim.app/",
  DEV_MODE: true,
};
```

Cambia dominio in un colpo:

```bash
npm install
npm run set-domain -- https://tuo-dominio.it
```

## Campi da creare nello strumento email (Brevo / MailerLite / Tally)

| Campo | Note |
| --- | --- |
| `list` | `user` o `provider` |
| `nome` | solo provider |
| `email` | |
| `citta` | |
| `tipo` | tipo professionista cercato (user) |
| `professione` | provider |
| `modalita` | provider: online / presenza / entrambe |
| `albo` | opzionale |
| `link` | sito o Instagram, opzionale |
| `consenso_privacy` | |
| `consenso_aggiornamenti` | |
| `utm_source` | |
| `utm_medium` | |
| `utm_campaign` | |
| `utm_content` | |
| `referrer` | hostname o `direct` |
| `landing_path` | path di atterraggio |
| `created_at` | ISO-8601 |

Mappatura dal JSON della landing: `name`→`nome`, `city`→`citta`, `professionType`→`tipo`, `profession`→`professione`, `mode`→`modalita`, `privacyConsent`→`consenso_privacy`, `emailUpdates`→`consenso_aggiornamenti`.

## Link UTM

Convenzione e tabella link pronti: [`docs/utm-links.md`](docs/utm-links.md).

Genera i QR (flyer / evento / locandina):

```bash
npm install
npm run make-qr
```

Output in `assets/qr/`.

## Email di conferma

Template HTML + testo in [`emails/`](emails/). Guida all’incolla e all’automazione: [`emails/README.md`](emails/README.md).

## Anteprima di condivisione (OG)

```bash
npm install
npx playwright install chromium
npm run make-og
```

Genera `assets/og-image.png` (e `.jpg`) da `tools/og/template.html`.

### Come controllare le anteprime dopo la pubblicazione

1. Pubblica il sito con dominio e `og:image` assoluti corretti.
2. **Facebook / Instagram (cache)**: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) → inserisci l’URL → *Scrape Again* / *Debug*.
3. **WhatsApp**: apri una chat, incolla il link, attendi l’anteprima (a volte serve un nuovo messaggio o aspettare lo svuotamento cache Meta).
4. **Instagram DM**: stesso ecosistema Meta; se l’immagine non si aggiorna, ripeti lo scrape nel Debugger.

## Pubblicare su Netlify

1. Collega il repo GitHub (o `npx netlify deploy --prod --dir=.`).
2. Publish directory: root (nessun build).
3. Form detection abilitata (Netlify Forms: `waitlist-user`, `waitlist-provider`).
4. Collega il dominio `mooslim.app` e aggiorna DNS.
5. Dopo il go-live: `DEV_MODE` può restare `true` (la simulazione scatta solo su localhost).

## Struttura

```
├── index.html / privacy.html
├── site.webmanifest
├── css/ style.css
├── js/ config.js, main.js
├── assets/ logo, favicon, og-image, qr/, fonts/
├── docs/ utm-links.md
├── emails/ confirm-user|provider .html/.txt + README
├── tools/ make-qr.mjs, set-domain.mjs, og/
└── README.md
```

## TODO (intervento manuale)

- [ ] Puntare il dominio `mooslim.app` a Netlify
- [ ] Creare i campi nella tabella sopra nello strumento email
- [ ] Incollare i template e attivare l’automazione di conferma
- [ ] Collegare Netlify Forms (webhook/notifica) o `FORM_ENDPOINT_*` allo strumento email
- [ ] Completare `privacy.html` con un avvocato
- [ ] Controllare anteprime OG dopo publish (Debugger / WhatsApp)
- [ ] Lighthouse mobile ≥ 90 prima del go-live definitivo
