# mOOslim — landing page pre-lancio

Landing statica (HTML/CSS/JS vanilla) per raccogliere iscritti a due waitlist separate: **user** (cerca un professionista) e **provider** (offre servizi).

Nessun framework, nessuna dipendenza npm a runtime, nessun cookie/tracker attivo.

## Avvio in locale

Dalla root del progetto:

```bash
# Python 3
python3 -m http.server 8080

# oppure Node (npx, solo per servire file statici)
npx --yes serve -l 8080
```

Apri [http://localhost:8080](http://localhost:8080).

Con endpoint vuoti e `DEV_MODE: true` in `js/config.js`, l’invio dei form simula il successo solo su `localhost` / `file://` (vedi console).

## Configurare gli endpoint dei form

Modifica `js/config.js`:

```js
window.MOOSLIM_CONFIG = {
  FORM_ENDPOINT_USER: "https://…",      // POST JSON lista "user"
  FORM_ENDPOINT_PROVIDER: "https://…",  // POST JSON lista "provider"
  CONTACT_EMAIL: "tuo@dominio.it",
  SITE_URL: "https://tuo-dominio.it",
  INSTAGRAM_URL: "https://www.instagram.com/mooslim.app/",
  DEV_MODE: false,
};
```

Ogni invio invia un JSON con almeno:

| Campo | Note |
| --- | --- |
| `list` | `"user"` o `"provider"` |
| `timestamp` | ISO-8601 |
| `utm_source`, `utm_medium`, `utm_campaign` | letti dall’URL |
| `email`, `city`, … | campi del form |
| `privacyConsent` | sempre `true` se inviato |
| `emailUpdates` | boolean, mai preselezionato |

Backend consigliati: Formspree, Basin, Cloudflare Workers, Netlify Forms (con adapter JSON), o API propria.

Aggiorna anche i placeholder `https://mooslim.app` in `index.html`, `privacy.html`, `robots.txt` e `sitemap.xml` quando il dominio è definitivo.

## Pubblicare su Cloudflare Pages

1. Crea un progetto su [Cloudflare Pages](https://pages.cloudflare.com/).
2. Collega il repository oppure carica la cartella.
3. **Build command**: lascia vuoto (sito statico).
4. **Build output directory**: `/` (root del progetto).
5. Imposta il dominio personalizzato e aggiorna canonical / sitemap / OG URL.
6. Compila gli endpoint in `js/config.js` (o iniettali in CI se preferisci non committarli).

## Pubblicare su Netlify

1. `netlify deploy --dir=.` oppure collega il repo su Netlify.
2. Publish directory: root del progetto (nessun build).
3. Opzionale: Netlify Forms — in tal caso adatta i form (attributo `netlify`) o continua con `fetch` verso un endpoint esterno.
4. Aggiorna dominio, SEO URL e `js/config.js`.

## Struttura

```
├── index.html
├── privacy.html
├── robots.txt
├── sitemap.xml
├── css/style.css
├── js/config.js
├── js/main.js
├── assets/
│   ├── logo.jpeg
│   ├── logo-wordmark.png
│   ├── favicon.ico / favicon-32.png / apple-touch-icon.png
│   ├── og-image.jpg
│   └── fonts/…
└── README.md
```

## TODO

- [ ] Sostituire / raffinare logo e favicon se necessario
- [ ] Compilare `FORM_ENDPOINT_USER` e `FORM_ENDPOINT_PROVIDER`
- [ ] Impostare `CONTACT_EMAIL` e `SITE_URL` reali
- [ ] Aggiornare canonical, OG URL, `robots.txt`, `sitemap.xml` con il dominio definitivo
- [ ] Completare `privacy.html` con un avvocato (`[DA COMPILARE CON AVVOCATO]`)
- [ ] Verificare Instagram `@mooslim.app`
- [ ] Mettere `DEV_MODE: false` in produzione
- [ ] (Opzionale) Aggiungere analytics privacy-friendly nel punto commentato in `index.html`
- [ ] Lighthouse mobile ≥ 90 su tutte le categorie prima del go-live
