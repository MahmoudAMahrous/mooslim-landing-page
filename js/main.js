(function () {
  "use strict";

  var cfg = window.MOOSLIM_CONFIG || {};

  function tt(key) {
    if (window.MOOSLIM_I18N && typeof window.MOOSLIM_I18N.t === "function") {
      return window.MOOSLIM_I18N.t(key);
    }
    return key;
  }

  /* ---- Contact email from config ---- */
  function applyContactEmail() {
    var email = cfg.CONTACT_EMAIL || "contact@mooslim.app";
    document.querySelectorAll("#contact-email").forEach(function (el) {
      el.href = "mailto:" + email;
      el.textContent = email;
    });
  }

  /* ---- Attribution (UTM + referrer + path; memoria JS, no storage) ---- */
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  var UTM_SAFE = /^[a-z0-9_-]+$/;

  function sanitizeUtmValue(raw) {
    if (raw == null || raw === "") return "";
    var v = String(raw).trim().toLowerCase().slice(0, 60);
    if (!v || !UTM_SAFE.test(v)) return "";
    return v;
  }

  function getReferrerDomain() {
    try {
      if (!document.referrer) return "direct";
      var host = new URL(document.referrer).hostname;
      return host || "direct";
    } catch (e) {
      return "direct";
    }
  }

  function getAttribution() {
    var params = new URLSearchParams(window.location.search);
    var out = {};
    UTM_KEYS.forEach(function (key) {
      out[key] = sanitizeUtmValue(params.get(key)) || "direct";
    });
    out.referrer = getReferrerDomain();
    out.landing_path = window.location.pathname || "/";
    return out;
  }

  /* In memoria per tutta la sessione di pagina (nessun cookie / storage) */
  var attribution = getAttribution();

  function getUtm() {
    return {
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_content: attribution.utm_content,
    };
  }

  function isDevHost() {
    var h = window.location.hostname;
    return (
      h === "localhost" ||
      h === "127.0.0.1" ||
      h === "" ||
      window.location.protocol === "file:"
    );
  }

  /* ---- Validation helpers ---- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(id, message) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    var fieldId = id.replace(/-error$/, "");
    var field = document.getElementById(fieldId);
    if (field) field.setAttribute("aria-invalid", "true");
  }

  function clearError(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = "";
    el.classList.remove("is-visible");
    var fieldId = id.replace(/-error$/, "");
    var field = document.getElementById(fieldId);
    if (field) field.removeAttribute("aria-invalid");
  }

  function clearAllErrors(prefix) {
    document.querySelectorAll('[id^="' + prefix + '"][id$="-error"]').forEach(function (el) {
      el.textContent = "";
      el.classList.remove("is-visible");
    });
    document.querySelectorAll("#waitlist-" + (prefix === "user" ? "user" : "provider") + " [aria-invalid]").forEach(
      function (el) {
        el.removeAttribute("aria-invalid");
      }
    );
  }

  function setStatus(el, type, message) {
    if (!el) return;
    el.className = "form-status is-visible form-status--" + type;
    el.textContent = message;
  }

  function clearStatus(el) {
    if (!el) return;
    el.className = "form-status";
    el.textContent = "";
  }

  /* ---- User form ---- */
  function validateUser(form) {
    var ok = true;
    clearAllErrors("user");

    var email = form.email.value.trim();
    var city = form.city.value.trim();
    var type = form.professionType.value.trim();
    var privacy = form.privacyConsent.checked;

    if (!email) {
      showError("user-email-error", tt("err.email_required"));
      ok = false;
    } else if (!EMAIL_RE.test(email)) {
      showError("user-email-error", tt("err.email_invalid"));
      ok = false;
    }

    if (!city) {
      showError("user-city-error", tt("err.city_required"));
      ok = false;
    }

    if (!type) {
      showError("user-profession-type-error", tt("err.profession_type"));
      ok = false;
    }

    if (!privacy) {
      showError("user-privacy-error", tt("err.privacy"));
      ok = false;
    }

    if (!form.emailUpdates.checked) {
      showError("user-updates-error", tt("err.updates"));
      ok = false;
    }

    return ok;
  }

  function validateProvider(form) {
    var ok = true;
    clearAllErrors("provider");

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var profession = form.profession.value.trim();
    var city = form.city.value.trim();
    var mode = form.mode.value;
    var link = form.link.value.trim();
    var privacy = form.privacyConsent.checked;

    if (!name) {
      showError("provider-name-error", tt("err.name_required"));
      ok = false;
    }

    if (!email) {
      showError("provider-email-error", tt("err.email_required"));
      ok = false;
    } else if (!EMAIL_RE.test(email)) {
      showError("provider-email-error", tt("err.email_invalid"));
      ok = false;
    }

    if (!profession) {
      showError("provider-profession-error", tt("err.profession_required"));
      ok = false;
    }

    if (!city) {
      showError("provider-city-error", tt("err.city_required"));
      ok = false;
    }

    if (!mode) {
      showError("provider-mode-error", tt("err.mode_required"));
      ok = false;
    }

    if (link) {
      try {
        var u = new URL(link);
        if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("bad");
      } catch (e) {
        showError("provider-link-error", tt("err.url_invalid"));
        ok = false;
      }
    }

    if (!privacy) {
      showError("provider-privacy-error", tt("err.privacy"));
      ok = false;
    }

    if (!form.emailUpdates.checked) {
      showError("provider-updates-error", tt("err.updates"));
      ok = false;
    }

    return ok;
  }

  function buildPayload(list, form) {
    var createdAt = new Date().toISOString();
    var base = {
      list: list,
      timestamp: createdAt,
      created_at: createdAt,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_content: attribution.utm_content,
      referrer: attribution.referrer,
      landing_path: attribution.landing_path,
      emailUpdates: !!form.emailUpdates.checked,
      privacyConsent: true,
    };

    if (list === "user") {
      return Object.assign(base, {
        email: form.email.value.trim(),
        city: form.city.value.trim(),
        professionType: form.professionType.value.trim(),
      });
    }

    return Object.assign(base, {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      profession: form.profession.value.trim(),
      city: form.city.value.trim(),
      mode: form.mode.value,
      phone: form.phone.value.trim() || null,
      albo: form.albo.value.trim() || null,
      link: form.link.value.trim() || null,
    });
  }

  function getEndpoint(list) {
    return list === "user" ? cfg.FORM_ENDPOINT_USER || "" : cfg.FORM_ENDPOINT_PROVIDER || "";
  }

  function isNetlifyHost() {
    var h = window.location.hostname;
    return h === "mooslim.netlify.app" || /\.netlify\.app$/.test(h) || h.endsWith(".netlify.com");
  }

  function shouldUseNetlifyForms(list) {
    if (getEndpoint(list)) return false;
    if (cfg.USE_NETLIFY_FORMS === false) return false;
    /* Localhost / file://: simulate so we don't POST to a static server */
    if (isDevHost()) return false;
    /* Any real host (Netlify production/preview, custom domain) uses Forms */
    return true;
  }

  function buildNetlifyBody(list, form) {
    var data = new FormData(form);
    var formName = form.getAttribute("name") || (list === "user" ? "waitlist-user" : "waitlist-provider");
    var createdAt = new Date().toISOString();

    data.set("form-name", formName);
    data.set("list", list);
    data.set("created_at", createdAt);
    data.set("utm_source", attribution.utm_source);
    data.set("utm_medium", attribution.utm_medium);
    data.set("utm_campaign", attribution.utm_campaign);
    data.set("utm_content", attribution.utm_content);
    data.set("referrer", attribution.referrer);
    data.set("landing_path", attribution.landing_path);
    data.set("privacyConsent", form.privacyConsent.checked ? "yes" : "no");
    data.set("emailUpdates", form.emailUpdates.checked ? "yes" : "no");

    return new URLSearchParams(data).toString();
  }

  function logDevPayloadSamples() {
    if (cfg.DEV_MODE === false || !isDevHost()) return;
    var userForm = document.getElementById("waitlist-user");
    var providerForm = document.getElementById("waitlist-provider");
    console.info("[mOOslim] attribution", attribution);
    if (userForm) {
      console.info("[mOOslim] payload sample user", buildPayload("user", userForm));
    }
    if (providerForm) {
      console.info("[mOOslim] payload sample provider", buildPayload("provider", providerForm));
    }
  }

  async function submitForm(list, form, submitBtn, statusEl) {
    var honeypot = form.company && form.company.value;
    if (honeypot) {
      // Silent success for bots
      setStatus(statusEl, "success", tt("form.success_user"));
      form.reset();
      return;
    }

    var valid = list === "user" ? validateUser(form) : validateProvider(form);
    if (!valid) {
      setStatus(statusEl, "error", tt("err.form_check"));
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    clearStatus(statusEl);
    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = tt("form.sending");

    var payload = buildPayload(list, form);
    var endpoint = getEndpoint(list);
    var useNetlify = shouldUseNetlifyForms(list);

    try {
      if (!endpoint && !useNetlify) {
        if (cfg.DEV_MODE !== false && isDevHost()) {
          await new Promise(function (r) {
            setTimeout(r, 600);
          });
          console.info("[mOOslim] Simulazione successo (sviluppo).", payload);
          setStatus(statusEl, "success", tt("form.success_user"));
          form.reset();
        } else {
          setStatus(statusEl, "error", tt("form.error_generic"));
        }
        return;
      }

      var res;
      if (useNetlify) {
        /* Netlify Forms expects urlencoded body + form-name */
        res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: buildNetlifyBody(list, form),
        });
      } else {
        res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }

      setStatus(
        statusEl,
        "success",
        list === "provider" ? tt("form.success_provider") : tt("form.success_user")
      );
      form.reset();
    } catch (err) {
      console.error("[mOOslim] Errore invio form:", err);
      setStatus(statusEl, "error", tt("form.error_generic"));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }

  function bindForms() {
    var userForm = document.getElementById("waitlist-user");
    var providerForm = document.getElementById("waitlist-provider");

    if (userForm) {
      userForm.addEventListener("submit", function (e) {
        e.preventDefault();
        submitForm(
          "user",
          userForm,
          document.getElementById("user-submit"),
          document.getElementById("user-status")
        );
      });
    }

    if (providerForm) {
      providerForm.addEventListener("submit", function (e) {
        e.preventDefault();
        submitForm(
          "provider",
          providerForm,
          document.getElementById("provider-submit"),
          document.getElementById("provider-status")
        );
      });
    }
  }

  /* ---- Reveal on scroll ---- */
  function prepareRevealTargets() {
    document.querySelectorAll("main .section").forEach(function (section) {
      var container = section.querySelector(":scope > .container");
      if (!container) return;

      var kids = Array.prototype.slice.call(container.children);
      kids.forEach(function (el, i) {
        if (el.classList.contains("reveal")) return;
        /* Skip nested form controls noise — animate panels/blocks only */
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", Math.min(i * 90, 360) + "ms");
      });
    });

    /* Stagger cards / steps inside grids */
    document
      .querySelectorAll(
        ".card-grid > *, .steps > *, .why-grid > *, .forms > *, .faq > details"
      )
      .forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", (i % 6) * 70 + "ms");
      });
  }

  function initReveal() {
    prepareRevealTargets();

    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach(function (n) {
      io.observe(n);
    });
  }

  /* ---- FAQ: ensure keyboard-friendly details (native) ---- */
  function enhanceFaq() {
    document.querySelectorAll(".faq details").forEach(function (d) {
      var summary = d.querySelector("summary");
      if (!summary) return;
      summary.setAttribute("aria-expanded", d.open ? "true" : "false");
      d.addEventListener("toggle", function () {
        summary.setAttribute("aria-expanded", d.open ? "true" : "false");
      });
    });
  }

  /* ---- Reading progress + end-of-page cue ---- */
  function initReadProgress() {
    var track = document.getElementById("read-progress");
    var bar = document.getElementById("read-progress-bar");
    var cue = document.getElementById("read-cue");
    if (!track || !bar) return;

    var lastStage = "";
    var cueHideTimer = 0;
    var ticking = false;

    function stageFor(p) {
      if (p >= 0.985) return "end";
      if (p >= 0.82) return "near";
      if (p >= 0.12) return "mid";
      return "start";
    }

    function updateCue(stage) {
      if (!cue) return;
      var key =
        stage === "end"
          ? "read.end"
          : stage === "near"
            ? "read.near"
            : stage === "mid"
              ? "read.mid"
              : "read.start";
      cue.hidden = false;
      cue.textContent = tt(key);
      cue.classList.toggle("is-end", stage === "end" || stage === "near");
      cue.classList.add("is-visible");

      window.clearTimeout(cueHideTimer);
      if (stage === "end") {
        cueHideTimer = window.setTimeout(function () {
          cue.classList.remove("is-visible");
        }, 3200);
      } else if (stage === "mid") {
        cueHideTimer = window.setTimeout(function () {
          cue.classList.remove("is-visible");
        }, 2200);
      }
    }

    function update() {
      ticking = false;
      if (!document.body.classList.contains("intro-done")) return;

      var doc = document.documentElement;
      var scrollable = Math.max(doc.scrollHeight - window.innerHeight, 1);
      var p = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      var pct = Math.round(p * 100);

      bar.style.width = pct + "%";
      track.setAttribute("aria-valuenow", String(pct));
      track.classList.toggle("is-near", p >= 0.82 && p < 0.985);
      track.classList.toggle("is-complete", p >= 0.985);

      var stage = stageFor(p);
      if (stage !== lastStage) {
        lastStage = stage;
        updateCue(stage);
      }
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("mooslim:langchange", function () {
      if (lastStage) updateCue(lastStage);
    });

    var observer = new MutationObserver(function () {
      if (document.body.classList.contains("intro-done")) {
        update();
        if (!lastStage) {
          lastStage = "start";
          updateCue("start");
        }
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    if (document.body.classList.contains("intro-done")) {
      update();
      lastStage = "start";
      updateCue("start");
    }
  }

  /* ---- Mobile nav ---- */
  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        open ? tt("a11y.menu_close") : tt("a11y.menu_open")
      );
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---- Chat intro (iPhone endless scroll → landing) ---- */
  var INTRO_MESSAGES = [
    { name: "Sara", side: "left", text: "Qualcuno conosce un’ostetrica musulmana a Milano?" },
    { name: "Yasmine", side: "right", text: "Hey, ci sono insegnanti di Corano per donne in questo gruppo?" },
    { name: "Omar", side: "left", text: "Un avvocato musulmano a Palermo?" },
    { name: "Layla", side: "right", text: "Qualcuno sa dove comprare hijab e vestiti modest online?" },
    { name: "Karim", side: "left", text: "Cercate una babysitter per sabato a Milano?" },
    { name: "Amina", side: "right", text: "Sapete un dentista che parla arabo a Bologna?" },
    { name: "Hassan", side: "left", text: "Serve un fotografo per un matrimonio islamico" },
    { name: "Noor", side: "right", text: "Consigli per un nutrizionista della comunità?" },
    { name: "Ibrahim", side: "left", text: "Chi conosce un’insegnante di arabo online?" },
    { name: "Fatima", side: "right", text: "C’è un commercialista musulmano a Roma?" },
    { name: "Yusuf", side: "left", text: "Qualcuno ha esperienza con psicologi della comunità?" },
    { name: "Maryam", side: "right", text: "Dove trovare abbigliamento modest per uomo?" },
    { name: "Bilal", side: "left", text: "Ostetrica musulmana a Napoli, per favore?" },
    { name: "Hana", side: "right", text: "Insegnante di Corano per bambini a Firenze?" },
    { name: "Adam", side: "left", text: "Avvocato per pratiche di cittadinanza a Napoli?" },
    { name: "Salma", side: "right", text: "Shop online affidabile per hijab premium?" },
  ];

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function finishChatIntro(intro) {
    if (!intro || intro.dataset.done === "1") return;
    intro.dataset.done = "1";
    intro.classList.add("is-exiting");
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-done");

    window.setTimeout(function () {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, 1400);
  }

  function buildPhoneChat(track) {
    if (!track) return;
    var frag = document.createDocumentFragment();

    function appendSet() {
      INTRO_MESSAGES.forEach(function (msg) {
        var p = document.createElement("p");
        p.className = "phone-bubble phone-bubble--" + msg.side;
        var name = document.createElement("span");
        name.className = "phone-bubble__name";
        name.textContent = msg.name;
        p.appendChild(name);
        p.appendChild(document.createTextNode(msg.text));
        frag.appendChild(p);
      });
    }

    /* Two identical sets → seamless loop at half height */
    appendSet();
    appendSet();
    track.appendChild(frag);
  }

  function initChatIntro() {
    var intro = document.getElementById("chat-intro");
    if (!intro) {
      document.body.classList.add("intro-done");
      document.body.classList.remove("intro-active");
      return;
    }

    if (prefersReducedMotion()) {
      finishChatIntro(intro);
      return;
    }

    var label = document.getElementById("chat-intro-label");
    var phone = document.getElementById("intro-phone");
    var track = document.getElementById("phone-chat-track");
    var skip = document.getElementById("chat-intro-skip");
    var timers = [];
    var cancelled = false;
    var scrolling = false;
    var offsetY = 0;
    var speed = 1.05;
    var halfHeight = 0;
    var rafId = 0;

    buildPhoneChat(track);

    function clearTimers() {
      timers.forEach(function (id) {
        window.clearTimeout(id);
      });
      timers = [];
    }

    function schedule(fn, delay) {
      timers.push(window.setTimeout(fn, delay));
    }

    function stopScroll() {
      scrolling = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function tick() {
      if (!scrolling || cancelled || !track) return;
      offsetY += speed;
      if (halfHeight > 0 && offsetY >= halfHeight) {
        offsetY -= halfHeight;
      }
      track.style.transform = "translate3d(0, " + -offsetY + "px, 0)";
      /* Accelerate so it feels endless / overwhelming — keep it readable */
      speed = Math.min(speed * 1.012, 6.5);
      rafId = window.requestAnimationFrame(tick);
    }

    function startScroll() {
      if (!track || cancelled) return;
      halfHeight = track.scrollHeight / 2;
      scrolling = true;
      rafId = window.requestAnimationFrame(tick);
    }

    function skipIntro() {
      if (cancelled) return;
      cancelled = true;
      clearTimers();
      stopScroll();
      finishChatIntro(intro);
    }

    if (skip) skip.addEventListener("click", skipIntro);

    document.addEventListener("keydown", function onKey(e) {
      if (e.key === "Escape" && !cancelled) {
        document.removeEventListener("keydown", onKey);
        skipIntro();
      }
    });

    /* Label → phone in → fast endless scroll → home */
    schedule(function () {
      if (cancelled) return;
      if (label) label.classList.add("is-visible");
    }, 200);

    schedule(function () {
      if (cancelled) return;
      if (phone) phone.classList.add("is-visible");
    }, 450);

    schedule(function () {
      if (cancelled) return;
      startScroll();
    }, 950);

    schedule(function () {
      if (cancelled) return;
      stopScroll();
      finishChatIntro(intro);
    }, 5600);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyContactEmail();
    bindForms();
    initReveal();
    enhanceFaq();
    initNav();
    initReadProgress();
    initChatIntro();
    logDevPayloadSamples();
  });
})();
