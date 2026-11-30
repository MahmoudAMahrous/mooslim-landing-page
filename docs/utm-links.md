# Link UTM — mOOslim waitlist

Base: `SITE_URL` = `https://mooslim.app` (modificabile in `js/config.js`).

## Convenzione

- Tutto **minuscolo**, valori con **trattini** (es. `waitlist-prelancio`).
- Solo caratteri `[a-z0-9-_]` (max 60). Il JS scarta valori non validi.
- `utm_campaign` fisso: `waitlist-prelancio`.
- Parametri letti dalla landing: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.
- Se un parametro manca o non è valido, il payload invia `direct`.
- In più al form: `referrer` (solo hostname, o `direct`) e `landing_path`.

Formato URL:

```
https://mooslim.app/?utm_source=…&utm_medium=…&utm_campaign=waitlist-prelancio&utm_content=…
```

## Link pronti

| Canale | source | medium | content | URL completo |
| --- | --- | --- | --- | --- |
| Instagram bio | `instagram` | `bio` | `bio` | https://mooslim.app/?utm_source=instagram&utm_medium=bio&utm_campaign=waitlist-prelancio&utm_content=bio |
| Instagram story | `instagram` | `story` | `story` | https://mooslim.app/?utm_source=instagram&utm_medium=story&utm_campaign=waitlist-prelancio&utm_content=story |
| Instagram reel | `instagram` | `reel` | `reel` | https://mooslim.app/?utm_source=instagram&utm_medium=reel&utm_campaign=waitlist-prelancio&utm_content=reel |
| Instagram post | `instagram` | `post` | `post` | https://mooslim.app/?utm_source=instagram&utm_medium=post&utm_campaign=waitlist-prelancio&utm_content=post |
| Instagram DM | `instagram` | `dm` | `dm` | https://mooslim.app/?utm_source=instagram&utm_medium=dm&utm_campaign=waitlist-prelancio&utm_content=dm |
| WhatsApp group | `whatsapp` | `group` | `group` | https://mooslim.app/?utm_source=whatsapp&utm_medium=group&utm_campaign=waitlist-prelancio&utm_content=group |
| WhatsApp broadcast | `whatsapp` | `broadcast` | `broadcast` | https://mooslim.app/?utm_source=whatsapp&utm_medium=broadcast&utm_campaign=waitlist-prelancio&utm_content=broadcast |
| WhatsApp DM | `whatsapp` | `dm` | `dm` | https://mooslim.app/?utm_source=whatsapp&utm_medium=dm&utm_campaign=waitlist-prelancio&utm_content=dm |
| Telegram group | `telegram` | `group` | `group` | https://mooslim.app/?utm_source=telegram&utm_medium=group&utm_campaign=waitlist-prelancio&utm_content=group |
| Facebook group | `facebook` | `group` | `group` | https://mooslim.app/?utm_source=facebook&utm_medium=group&utm_campaign=waitlist-prelancio&utm_content=group |
| Facebook post | `facebook` | `post` | `post` | https://mooslim.app/?utm_source=facebook&utm_medium=post&utm_campaign=waitlist-prelancio&utm_content=post |
| TikTok bio | `tiktok` | `bio` | `bio` | https://mooslim.app/?utm_source=tiktok&utm_medium=bio&utm_campaign=waitlist-prelancio&utm_content=bio |
| Email firma | `email` | `firma` | `firma` | https://mooslim.app/?utm_source=email&utm_medium=firma&utm_campaign=waitlist-prelancio&utm_content=firma |
| QR flyer | `qr` | `flyer` | `flyer` | https://mooslim.app/?utm_source=qr&utm_medium=flyer&utm_campaign=waitlist-prelancio&utm_content=flyer |
| QR evento | `qr` | `evento` | `evento` | https://mooslim.app/?utm_source=qr&utm_medium=evento&utm_campaign=waitlist-prelancio&utm_content=evento |
| QR locandina | `qr` | `locandina` | `locandina` | https://mooslim.app/?utm_source=qr&utm_medium=locandina&utm_campaign=waitlist-prelancio&utm_content=locandina |
| Partner associazione | `partner` | `associazione` | `associazione` | https://mooslim.app/?utm_source=partner&utm_medium=associazione&utm_campaign=waitlist-prelancio&utm_content=associazione |
| Partner creator | `partner` | `creator` | `creator` | https://mooslim.app/?utm_source=partner&utm_medium=creator&utm_campaign=waitlist-prelancio&utm_content=creator |

## Generare i QR

Dalla root del progetto (richiede Node, solo sviluppo):

```bash
npm install
npm run make-qr
```

I file SVG/PNG finiscono in `assets/qr/`.
