/**
 * Endpoint configurabili per le waitlist.
 * Di default su Netlify usiamo Netlify Forms (nessun URL da compilare).
 * Opzionale: FORM_ENDPOINT_* per un backend esterno al posto di Netlify Forms.
 */
window.MOOSLIM_CONFIG = {
  /* Lascia vuoti per usare Netlify Forms su produzione */
  FORM_ENDPOINT_USER: "",
  FORM_ENDPOINT_PROVIDER: "",
  /* true = preferisci Netlify Forms quando gli endpoint sono vuoti */
  USE_NETLIFY_FORMS: true,
  CONTACT_EMAIL: "contatto@mooslim.app",
  SITE_URL: "https://mooslim.netlify.app",
  INSTAGRAM_URL: "https://www.instagram.com/mooslim.app/",
  DEV_MODE: true, // simulazione solo su localhost / file://
};
