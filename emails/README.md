# Email di conferma — mOOslim

Template pronti da incollare nello strumento email (Brevo, MailerLite o equivalente).

| File | Uso |
| --- | --- |
| `confirm-user.html` / `.txt` | Conferma lista **user** |
| `confirm-provider.html` / `.txt` | Conferma lista **provider** |

## Segnaposto generici → sintassi tool

Nei file usiamo doppie parentesi quadre. Sostituiscile con i tag del tuo strumento:

| Generico | Brevo (verificato) | MailerLite (verificato) |
| --- | --- | --- |
| `[[NOME]]` | `{{ contact.FIRSTNAME }}` (o l’attributo custom che usi, es. `{{ contact.NOME }}`) | `{$name}` (o il Tag del campo custom in Subscribers → Fields) |
| `[[LINK_PRIVACY]]` | URL fisso `https://mooslim.app/privacy.html` oppure attributo custom | URL fisso o campo custom |
| `[[LINK_DISISCRIZIONE]]` | `{{unsubscribe}}` | `{$unsubscribe}` |

Fonti:
- Brevo: [Template Language](https://help.brevo.com/hc/en-us/articles/360000946299-Personalize-your-messages-with-dynamic-content-Brevo-Template-Language) (`{{unsubscribe}}`, `{{ contact.ATTRIBUTE }}`)
- MailerLite: [Variables](https://www.mailerlite.com/help/how-to-use-variables-in-mailerlite) (`{$unsubscribe}`, `{$name}`)

Per l’utente (form senza nome) il template apre con «Ciao,» — non serve `[[NOME]]`.

## Passi per attivare l’invio automatico

### 1. Crea i campi contatto
Vedi la tabella campi nel README principale del repo (`list`, `utm_*`, `referrer`, `landing_path`, ecc.).

### 2. Crea due template
1. Copia l’HTML di `confirm-user.html` / `confirm-provider.html` nell’editor HTML del tool (o importalo).
2. Sostituisci i segnaposto `[[…]]` con la sintassi della tabella sopra.
3. Imposta oggetto e preheader come indicato nei file `.txt`.
4. Allega o verifica anche la versione testo.

### 3. Automazione alla nuova iscrizione
- **Brevo**: Automation → trigger “contact added to list” (o form/webhook) → azione “Send email” con il template corretto in base a `list` = `user` | `provider`.
- **MailerLite**: Automation → trigger “Joins a group / form” → email di conferma. Usa due gruppi/form se user e provider sono separati.
- **Tally** (se usi Tally come form): Workflow → “Send email” dopo submit, oppure webhook verso Brevo/MailerLite.

### 4. Collega la landing
Oggi i form usano **Netlify Forms**. Per far partire le email di conferma:
- collega una notifica Netlify Forms → webhook verso lo strumento email, **oppure**
- imposta `FORM_ENDPOINT_USER` / `FORM_ENDPOINT_PROVIDER` in `js/config.js` verso un endpoint che crea il contatto e triggera l’automazione.

### 5. Test
Invia un’iscrizione di prova da [https://mooslim.app](https://mooslim.app) (o Netlify) e verifica inbox + link disiscrizione + privacy.
