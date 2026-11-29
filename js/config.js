/**
 * Endpoint configurabili per le waitlist.
 * Compila gli URL (es. Formspree, Cloudflare Workers, Netlify Forms proxy).
 * Se vuoti: in sviluppo (localhost / file://) viene simulato il successo;
 * in produzione viene mostrato un errore chiaro.
 */
window.MOOSLIM_CONFIG = {
  FORM_ENDPOINT_USER: "",
  FORM_ENDPOINT_PROVIDER: "",
  CONTACT_EMAIL: "contatto@mooslim.app", // [DA COMPILARE]
  SITE_URL: "https://mooslim.app", // [DA COMPILARE] usato per canonical/SEO
  INSTAGRAM_URL: "https://www.instagram.com/mooslim.app/",
  DEV_MODE: true, // metti false in produzione se gli endpoint sono ancora vuoti
};
