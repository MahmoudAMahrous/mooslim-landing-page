(function () {
  "use strict";

  var STORAGE_KEY = "mooslim-lang";
  var SUPPORTED = ["it", "en", "ar", "fr", "de"];

  var STRINGS = {
    it: {
      "meta.title": "mOOslim | L’app per la comunità musulmana in Italia",
      "meta.description":
        "Trova e prenota professionisti e servizi della comunità musulmana, in tutta Italia e online. Iscriviti alla lista d’attesa.",
      "a11y.skip": "Vai al contenuto",
      "a11y.nav": "Principale",
      "a11y.menu_open": "Apri il menu",
      "a11y.menu_close": "Chiudi il menu",
      "a11y.lang": "Lingua",
      "a11y.read_progress": "Avanzamento lettura della pagina",
      "intro.label": "Ogni giorno, nei gruppi…",
      "intro.skip": "Salta",
      "nav.why": "Perché",
      "nav.categories": "Cosa trovi",
      "nav.how": "Come funziona",
      "nav.waitlist": "Liste d’attesa",
      "nav.faq": "FAQ",
      "nav.cta": "Iscriviti",
      "hero.eyebrow": "L’app che costruisce la Ummah italiana",
      "hero.title": "Professionisti di cui ti fidi, a portata di click.",
      "hero.lead":
        "mOOslim ti aiuta a trovare e prenotare professionisti e servizi della comunità musulmana, in tutta Italia e online. Lancio in arrivo.",
      "hero.cta_seek": "Cerco un professionista",
      "hero.cta_offer": "Sono un professionista",
      "hero.hint_free": "Gratuita per chi cerca",
      "hero.hint_founder": "Profilo premium inizialmente gratuito per i primi professionisti",
      "hero.chip_italy": "In tutta Italia",
      "hero.chip_online": "Anche online",
      "why.eyebrow": "Perché mOOslim?",
      "why.title": "Perché mOOslim?",
      "why.deen_title": "Uniti dal Deen",
      "why.deen_body":
        "mOOslim nasce da un’intenzione sincera: creare uno spazio pensato per la Ummah, in cui musulmani e professionisti possano incontrarsi, collaborare e offrire i propri servizi nel rispetto dei principi dell’Islam. Vogliamo contribuire a un’economia più consapevole, fondata su valori come onestà, rispetto e beneficio reciproco, cercando di allontanarci il più possibile da ciò che non è halal.",
      "why.trust_title": "Fiducia",
      "why.trust_body":
        "La fiducia è un principio fondamentale nella nostra religione. Per questo vogliamo promuovere trasparenza, responsabilità e correttezza, valorizzando professionisti che condividono un approccio etico al proprio lavoro. La nostra intenzione è costruire uno spazio in cui sentirsi accolti e potersi affidare agli altri con maggiore serenità.",
      "why.close_title": "Vicinanza",
      "why.close_body":
        "La Ummah è anche sostegno reciproco. Vogliamo rendere più semplice trovare professionisti, attività e servizi che rispettino i nostri valori, favorendo la collaborazione tra musulmani e contribuendo alla crescita di una rete solidale in tutta Italia.",
      "why.ease_title": "Comodità",
      "why.ease_body":
        "Cerchiamo di rendere tutto più semplice, perché trovare un professionista affidabile non dovrebbe essere complicato. In pochi tap puoi scoprire servizi, conoscere professionisti e metterti in contatto con loro, risparmiando tempo e rafforzando i legami all’interno della nostra comunità.",
      "cats.eyebrow": "Categorie",
      "cats.title": "Cosa puoi trovare",
      "cats.lead":
        "Finalmente non dovrai più scendere a compromessi con i tuoi valori islamici. I professionisti su mOOslim condividono i tuoi valori e il tuo stile di vita.",
      "cats.health_title": "Salute e benessere",
      "cats.health_body": "Psicologi, nutrizionisti e altri professionisti del benessere",
      "cats.legal_title": "Legale e fiscale",
      "cats.legal_body": "Avvocati, commercialisti, consulenti del lavoro",
      "cats.study_title": "Studio e lingue",
      "cats.study_body": "Tutor, ripetizioni, traduttori e mediatori",
      "cats.islam_title": "Studi islamici",
      "cats.islam_body": "Insegnanti di Corano, Fiqh e scienze islamiche",
      "cats.family_title": "Famiglia ed eventi",
      "cats.family_body": "Fotografi, wedding planner e servizi per le occasioni importanti",
      "cats.more_title": "E molto altro in arrivo",
      "cats.more_body": "Nuove categorie e professionisti si aggiungeranno nel tempo",
      "how.eyebrow": "Come funziona",
      "how.title": "Cerca, scegli, prenota e raccomanda",
      "how.lead": "Un percorso semplice per metterti in contatto con professionisti della comunità.",
      "how.s1_title": "Cerca",
      "how.s1_body": "Trova il professionista giusto per le tue esigenze, in tutta Italia o online.",
      "how.s2_title": "Scegli",
      "how.s2_body":
        "Consulta i profili, confronta disponibilità e modalità di servizio, e leggi le recensioni della community.",
      "how.s3_title": "Prenota",
      "how.s3_body": "Richiedi un appuntamento e ricevi aggiornamenti sul tuo percorso.",
      "how.s4_title": "Raccomanda",
      "how.s4_body":
        "Hai trovato un professionista di cui ti fidi? Consiglialo alla community: aiuta altri a scegliere con più serenità.",
      "prov.eyebrow": "Per i professionisti",
      "prov.title": "Entra tra i primi professionisti fondatori",
      "prov.p1_title": "Profilo gratuito",
      "prov.p1_body": "Attiva il profilo fondatore senza costi iniziali.",
      "prov.p2_title": "Mostra i tuoi servizi",
      "prov.p2_body": "Presenta cosa offri in modo chiaro, così chi cerca ti trova subito.",
      "prov.p3_title": "Accetta le prenotazioni",
      "prov.p3_body": "Ricevi le richieste e conferma gli appuntamenti dalla community.",
      "prov.p4_title": "Amplia la tua portata",
      "prov.p4_body": "Raggiungi persone in tutta Italia, in presenza e online.",
      "prov.p5_title": "Visibilità prioritaria",
      "prov.p5_body": "Compari tra i primi profili mostrati al lancio.",
      "prov.p6_title": "Recensioni a due vie",
      "prov.p6_body":
        "Puoi recensire il cliente e leggere le sue recensioni: fiducia che va in entrambe le direzioni.",
      "prov.cta": "Iscriviti come professionista",
      "lists.eyebrow": "Liste d’attesa",
      "lists.title": "Iscriviti ora",
      "lists.lead":
        "Due liste separate: una per chi cerca un professionista, una per chi offre servizi.",
      "form.user_title": "Cerco un professionista",
      "form.user_desc": "Lascia i tuoi contatti: ti avviseremo quando mOOslim sarà disponibile.",
      "form.email": "Email *",
      "form.city": "Città *",
      "form.profession_type": "Tipo di professionista *",
      "form.profession_ph": "Es. psicologo, avvocato, insegnante di Corano…",
      "form.privacy_prefix": "Ho letto e accetto l’",
      "form.privacy_link": "informativa privacy",
      "form.privacy_suffix": " *",
      "form.updates": "Voglio essere avvisato del lancio di mOOslim via email *",
      "form.user_submit": "Iscrivimi alla lista",
      "form.provider_title": "Offro i miei servizi",
      "form.provider_desc":
        "Entra nella lista dei professionisti fondatori e ricevi priorità al lancio.",
      "form.name": "Nome *",
      "form.profession": "Professione *",
      "form.phone": "Telefono",
      "form.optional": "(opzionale)",
      "form.mode": "Modalità *",
      "form.mode_placeholder": "Seleziona…",
      "form.mode_online": "Online",
      "form.mode_presenza": "In presenza",
      "form.mode_both": "Entrambe",
      "form.albo": "Numero d’albo",
      "form.link": "Link a sito o Instagram",
      "form.provider_submit": "Iscrivimi come professionista",
      "faq.eyebrow": "Domande frequenti",
      "faq.title": "FAQ",
      "faq.q1": "Come verificate i professionisti?",
      "faq.a1":
        "Per le professioni con albo controlliamo l’iscrizione nei registri pubblici e indichiamo la data del controllo. Inoltre controlliamo attivamente i profili, perché restino appropriati e coerenti con i valori islamici della community.",
      "faq.q2": "Quanto costa?",
      "faq.a2":
        "Per chi cerca è gratuita. Ai primi professionisti offriamo il profilo fondatore gratuito.",
      "faq.q3": "Come trattiamo i miei dati?",
      "faq.a3":
        "Usiamo i tuoi dati solo per la lista d’attesa e per avvisarti del lancio. Puoi chiederne la cancellazione in qualsiasi momento scrivendo a contact@mooslim.app.",
      "faq.q4": "Chi può iscriversi come professionista?",
      "faq.a4":
        "Tutti sono i benvenuti: dal medico al piccolo imprenditore, da chi offre un servizio artigianale a chi ha appena iniziato. Vogliamo che tu faccia parte della nostra community e aiutarti a crescere — perché più siamo, meglio è. Sii parte del cambiamento e contribuisci a rendere forte l’ummah. Per le professioni con albo verifichiamo comunque l’iscrizione.",
      "faq.q5": "Quando esce l’app?",
      "faq.a5":
        "Stiamo lavorando al lancio e stiamo raccogliendo più professionisti possibile, così che l’app sia utile fin dal primo giorno. Iscriviti alla lista d’attesa per essere tra i primi ad accedere — e condividila: ogni condivisione ci aiuta a far diventare realtà questo sogno.",
      "footer.tagline": "Professionisti di cui ti fidi, vicino a te. In tutta Italia.",
      "footer.privacy": "Privacy",
      "read.start": "Scorri per leggere tutta la pagina",
      "read.mid": "Continua a scorrere",
      "read.near": "Stai arrivando alla fine",
      "read.end": "Hai raggiunto la fine",
      "err.email_required": "Inserisci la tua email.",
      "err.email_invalid": "Inserisci un’email valida.",
      "err.city_required": "Inserisci la tua città.",
      "err.profession_type": "Indica che tipo di professionista cerchi.",
      "err.privacy": "Devi accettare l’informativa privacy.",
      "err.updates": "Spunta la casella per essere avvisato del lancio.",
      "err.name_required": "Inserisci il tuo nome.",
      "err.profession_required": "Inserisci la tua professione.",
      "err.mode_required": "Seleziona la modalità di servizio.",
      "err.url_invalid": "Inserisci un URL valido (es. https://…).",
      "err.form_check": "Controlla i campi evidenziati e riprova.",
      "form.sending": "Invio in corso…",
      "form.success_user": "Iscrizione ricevuta. Ti avviseremo al lancio.",
      "form.success_provider": "Iscrizione ricevuta. Grazie per unirti ai fondatori.",
      "form.error_generic": "Qualcosa non ha funzionato. Riprova tra poco.",
      "lang.it": "Italiano",
      "lang.en": "English",
      "lang.ar": "العربية",
      "lang.fr": "Français",
      "lang.de": "Deutsch",
    },
    en: {
      "meta.title": "mOOslim | The app for the Muslim community in Italy",
      "meta.description":
        "Find and book professionals and services from the Muslim community, across Italy and online. Join the waitlist.",
      "a11y.skip": "Skip to content",
      "a11y.nav": "Main",
      "a11y.menu_open": "Open menu",
      "a11y.menu_close": "Close menu",
      "a11y.lang": "Language",
      "a11y.read_progress": "Page reading progress",
      "intro.label": "Every day, in the groups…",
      "intro.skip": "Skip",
      "nav.why": "Why",
      "nav.categories": "What you’ll find",
      "nav.how": "How it works",
      "nav.waitlist": "Waitlists",
      "nav.faq": "FAQ",
      "nav.cta": "Join",
      "hero.eyebrow": "The app building the Italian Ummah",
      "hero.title": "Trusted professionals, a click away.",
      "hero.lead":
        "mOOslim helps you find and book professionals and services from the Muslim community, across Italy and online. Launch coming soon.",
      "hero.cta_seek": "I’m looking for a professional",
      "hero.cta_offer": "I’m a professional",
      "hero.hint_free": "Free for seekers",
      "hero.hint_founder": "Premium profile free at first for early professionals",
      "hero.chip_italy": "Across Italy",
      "hero.chip_online": "Also online",
      "why.eyebrow": "Why mOOslim?",
      "why.title": "Why mOOslim?",
      "why.deen_title": "United by Deen",
      "why.deen_body":
        "mOOslim comes from a sincere intention: to create a space made for the Ummah, where Muslims and professionals can meet, collaborate, and offer their services in line with Islamic principles. We want to contribute to a more conscious economy, grounded in honesty, respect, and mutual benefit, staying as far as possible from what is not halal.",
      "why.trust_title": "Trust",
      "why.trust_body":
        "Trust is a core principle in our faith. That is why we promote transparency, responsibility, and fairness, highlighting professionals who share an ethical approach to their work. Our intention is to build a space where people feel welcomed and can rely on others with greater ease.",
      "why.close_title": "Closeness",
      "why.close_body":
        "The Ummah is also mutual support. We want to make it easier to find professionals, businesses, and services that respect our values, encouraging collaboration among Muslims and growing a solidarity network across Italy.",
      "why.ease_title": "Ease",
      "why.ease_body":
        "We aim to keep things simple, because finding a reliable professional should not be complicated. In a few taps you can discover services, learn about professionals, and get in touch — saving time and strengthening bonds within our community.",
      "cats.eyebrow": "Categories",
      "cats.title": "What you can find",
      "cats.lead":
        "Finally, you no longer have to compromise your Islamic values. Professionals on mOOslim share your values and way of life.",
      "cats.health_title": "Health & wellbeing",
      "cats.health_body": "Psychologists, nutritionists, and other wellbeing professionals",
      "cats.legal_title": "Legal & tax",
      "cats.legal_body": "Lawyers, accountants, employment consultants",
      "cats.study_title": "Study & languages",
      "cats.study_body": "Tutors, tutoring, translators, and mediators",
      "cats.islam_title": "Islamic studies",
      "cats.islam_body": "Teachers of Qur’an, Fiqh, and Islamic sciences",
      "cats.family_title": "Family & events",
      "cats.family_body": "Photographers, wedding planners, and services for important occasions",
      "cats.more_title": "And much more coming",
      "cats.more_body": "New categories and professionals will be added over time",
      "how.eyebrow": "How it works",
      "how.title": "Search, choose, book, and recommend",
      "how.lead": "A simple path to connect with professionals in the community.",
      "how.s1_title": "Search",
      "how.s1_body": "Find the right professional for your needs, across Italy or online.",
      "how.s2_title": "Choose",
      "how.s2_body":
        "Browse profiles, compare availability and service modes, and read community reviews.",
      "how.s3_title": "Book",
      "how.s3_body": "Request an appointment and get updates along the way.",
      "how.s4_title": "Recommend",
      "how.s4_body":
        "Found a professional you trust? Recommend them to the community and help others choose with more ease.",
      "prov.eyebrow": "For professionals",
      "prov.title": "Join the first founder professionals",
      "prov.p1_title": "Free profile",
      "prov.p1_body": "Activate your founder profile with no upfront cost.",
      "prov.p2_title": "Show your services",
      "prov.p2_body": "Present what you offer clearly so seekers find you right away.",
      "prov.p3_title": "Accept bookings",
      "prov.p3_body": "Receive requests and confirm appointments from the community.",
      "prov.p4_title": "Grow your reach",
      "prov.p4_body": "Reach people across Italy, in person and online.",
      "prov.p5_title": "Priority visibility",
      "prov.p5_body": "Appear among the first profiles shown at launch.",
      "prov.p6_title": "Two-way reviews",
      "prov.p6_body":
        "You can review the client and read their reviews: trust that goes both ways.",
      "prov.cta": "Join as a professional",
      "lists.eyebrow": "Waitlists",
      "lists.title": "Join now",
      "lists.lead":
        "Two separate lists: one for people seeking a professional, one for people offering services.",
      "form.user_title": "I’m looking for a professional",
      "form.user_desc": "Leave your details: we’ll notify you when mOOslim is available.",
      "form.email": "Email *",
      "form.city": "City *",
      "form.profession_type": "Type of professional *",
      "form.profession_ph": "E.g. psychologist, lawyer, Qur’an teacher…",
      "form.privacy_prefix": "I have read and accept the ",
      "form.privacy_link": "privacy notice",
      "form.privacy_suffix": " *",
      "form.updates": "I want to be notified of the mOOslim launch by email *",
      "form.user_submit": "Join the waitlist",
      "form.provider_title": "I offer my services",
      "form.provider_desc": "Join the founder professionals list and get priority at launch.",
      "form.name": "Name *",
      "form.profession": "Profession *",
      "form.phone": "Phone",
      "form.optional": "(optional)",
      "form.mode": "Mode *",
      "form.mode_placeholder": "Select…",
      "form.mode_online": "Online",
      "form.mode_presenza": "In person",
      "form.mode_both": "Both",
      "form.albo": "Professional register number",
      "form.link": "Website or Instagram link",
      "form.provider_submit": "Join as a professional",
      "faq.eyebrow": "Frequently asked questions",
      "faq.title": "FAQ",
      "faq.q1": "How do you verify professionals?",
      "faq.a1":
        "For regulated professions we check public registers and show the verification date. We also actively review profiles so they stay appropriate and aligned with the community’s Islamic values.",
      "faq.q2": "How much does it cost?",
      "faq.a2": "It’s free for seekers. Early professionals get a free founder profile.",
      "faq.q3": "How do you handle my data?",
      "faq.a3":
        "We use your data only for the waitlist and to notify you of the launch. You can request deletion at any time by writing to contact@mooslim.app.",
      "faq.q4": "Who can join as a professional?",
      "faq.a4":
        "Everyone is welcome: from doctors to small business owners, from craftspeople to those just starting out. We want you in our community and to help you grow — because the more of us there are, the better. Be part of the change and help strengthen the ummah. For regulated professions we still verify registration.",
      "faq.q5": "When does the app launch?",
      "faq.a5":
        "We’re working on the launch and gathering as many professionals as possible so the app is useful from day one. Join the waitlist to be among the first to access it — and share it: every share helps make this dream real.",
      "footer.tagline": "Trusted professionals, close to you. Across Italy.",
      "footer.privacy": "Privacy",
      "read.start": "Scroll to read the whole page",
      "read.mid": "Keep scrolling",
      "read.near": "You’re almost at the end",
      "read.end": "You’ve reached the end",
      "err.email_required": "Enter your email.",
      "err.email_invalid": "Enter a valid email.",
      "err.city_required": "Enter your city.",
      "err.profession_type": "Tell us what kind of professional you’re looking for.",
      "err.privacy": "You must accept the privacy notice.",
      "err.updates": "Tick the box to be notified of the launch.",
      "err.name_required": "Enter your name.",
      "err.profession_required": "Enter your profession.",
      "err.mode_required": "Select a service mode.",
      "err.url_invalid": "Enter a valid URL (e.g. https://…).",
      "err.form_check": "Check the highlighted fields and try again.",
      "form.sending": "Sending…",
      "form.success_user": "You’re on the list. We’ll notify you at launch.",
      "form.success_provider": "You’re on the list. Thanks for joining the founders.",
      "form.error_generic": "Something went wrong. Please try again shortly.",
      "lang.it": "Italiano",
      "lang.en": "English",
      "lang.ar": "العربية",
      "lang.fr": "Français",
      "lang.de": "Deutsch",
    },
    ar: {
      "meta.title": "mOOslim | التطبيق لمجتمع المسلمين في إيطاليا",
      "meta.description":
        "اعثر واحجز محترفين وخدمات من المجتمع المسلم في جميع أنحاء إيطاليا وعبر الإنترنت. انضم إلى قائمة الانتظار.",
      "a11y.skip": "انتقل إلى المحتوى",
      "a11y.nav": "الرئيسية",
      "a11y.menu_open": "فتح القائمة",
      "a11y.menu_close": "إغلاق القائمة",
      "a11y.lang": "اللغة",
      "a11y.read_progress": "تقدم قراءة الصفحة",
      "intro.label": "كل يوم، في المجموعات…",
      "intro.skip": "تخطَّ",
      "nav.why": "لماذا",
      "nav.categories": "ماذا تجد",
      "nav.how": "كيف يعمل",
      "nav.waitlist": "قوائم الانتظار",
      "nav.faq": "الأسئلة",
      "nav.cta": "سجّل",
      "hero.eyebrow": "التطبيق الذي يبني الأمة الإيطالية",
      "hero.title": "محترفون تثق بهم، بضغطة واحدة",
      "hero.lead":
        "يساعدك mOOslim على إيجاد وحجز محترفين وخدمات من المجتمع المسلم في جميع أنحاء إيطاليا وعبر الإنترنت. الإطلاق قريب.",
      "hero.cta_seek": "أبحث عن محترف",
      "hero.cta_offer": "أنا محترف",
      "hero.hint_free": "مجاني لمن يبحث",
      "hero.hint_founder": "ملف مميز مجاني في البداية لأوائل المحترفين",
      "hero.chip_italy": "في كل إيطاليا",
      "hero.chip_online": "وأيضاً أونلاين",
      "why.eyebrow": "لماذا mOOslim؟",
      "why.title": "لماذا mOOslim؟",
      "why.deen_title": "متحدون بالدين",
      "why.deen_body":
        "ينشأ mOOslim من نية صادقة: خلق مساحة مصممة للأمة، حيث يلتقي المسلمون والمحترفون ويتعاونون ويقدّمون خدماتهم وفق مبادئ الإسلام. نريد المساهمة في اقتصاد أكثر وعياً، قائم على الصدق والاحترام والمنفعة المتبادلة، والابتعاد قدر الإمكان عمّا ليس حلالاً.",
      "why.trust_title": "الثقة",
      "why.trust_body":
        "الثقة مبدأ أساسي في ديننا. لذلك نعزّز الشفافية والمسؤولية والنزاهة، ونُبرز المحترفين الذين يشاركوننا نهجاً أخلاقياً في عملهم. نيتنا بناء مساحة يشعر فيها الجميع بالترحيب ويمكن الاعتماد على الآخرين بأكبر قدر من الطمأنينة.",
      "why.close_title": "القرب",
      "why.close_body":
        "الأمة أيضاً دعم متبادل. نريد تسهيل إيجاد المحترفين والأنشطة والخدمات التي تحترم قيمنا، وتشجيع التعاون بين المسلمين والمساهمة في نمو شبكة تضامن في كل إيطاليا.",
      "why.ease_title": "السهولة",
      "why.ease_body":
        "نسعى لتبسيط كل شيء، لأن إيجاد محترف موثوق لا ينبغي أن يكون معقداً. ببضع نقرات يمكنك اكتشاف الخدمات والتعرّف على المحترفين والتواصل معهم، موفّراً الوقت ومعزّزاً الروابط داخل مجتمعنا.",
      "cats.eyebrow": "الفئات",
      "cats.title": "ماذا يمكنك أن تجد",
      "cats.lead":
        "أخيراً لن تضطر للتنازل عن قيمك الإسلامية. المحترفون على mOOslim يشاركونك قيمك وأسلوب حياتك.",
      "cats.health_title": "الصحة والعافية",
      "cats.health_body": "أخصائيو نفس وتغذية وغيرهم من محترفي العافية",
      "cats.legal_title": "القانون والضرائب",
      "cats.legal_body": "محامون ومحاسبون ومستشارو عمل",
      "cats.study_title": "الدراسة واللغات",
      "cats.study_body": "معلمون ودروس خصوصية ومترجمون ووسطاء",
      "cats.islam_title": "الدراسات الإسلامية",
      "cats.islam_body": "معلمو قرآن وفقه وعلوم إسلامية",
      "cats.family_title": "الأسرة والمناسبات",
      "cats.family_body": "مصورون ومنظمو أعراس وخدمات للمناسبات المهمة",
      "cats.more_title": "والمزيد قادم",
      "cats.more_body": "ستُضاف فئات ومحترفون جدد مع الوقت",
      "how.eyebrow": "كيف يعمل",
      "how.title": "ابحث، اختر، احجز، وأوصِ",
      "how.lead": "مسار بسيط للتواصل مع محترفي المجتمع.",
      "how.s1_title": "ابحث",
      "how.s1_body": "اعثر على المحترف المناسب لاحتياجاتك، في كل إيطاليا أو أونلاين.",
      "how.s2_title": "اختر",
      "how.s2_body": "اطّلع على الملفات وقارن التوافر وطريقة الخدمة واقرأ تقييمات المجتمع.",
      "how.s3_title": "احجز",
      "how.s3_body": "اطلب موعداً واحصل على تحديثات حول مسارك.",
      "how.s4_title": "أوصِ",
      "how.s4_body":
        "وجدت محترفاً تثق به؟ أوصِ به للمجتمع: ساعد الآخرين على الاختيار بمزيد من الطمأنينة.",
      "prov.eyebrow": "للمحترفين",
      "prov.title": "انضم إلى أوائل المحترفين المؤسسين",
      "prov.p1_title": "ملف مجاني",
      "prov.p1_body": "فعّل ملف المؤسس دون تكاليف أولية.",
      "prov.p2_title": "اعرض خدماتك",
      "prov.p2_body": "قدّم ما تقدّمه بوضوح حتى يجدك الباحثون فوراً.",
      "prov.p3_title": "اقبل الحجوزات",
      "prov.p3_body": "استقبل الطلبات وأكّد المواعيد من المجتمع.",
      "prov.p4_title": "وسّع نطاقك",
      "prov.p4_body": "اوصل إلى أشخاص في كل إيطاليا، حضوراً وأونلاين.",
      "prov.p5_title": "ظهور أولوي",
      "prov.p5_body": "تظهر بين أوائل الملفات المعروضة عند الإطلاق.",
      "prov.p6_title": "تقييمات ثنائية",
      "prov.p6_body": "يمكنك تقييم العميل وقراءة تقييماته: ثقة في الاتجاهين.",
      "prov.cta": "سجّل كمحترف",
      "lists.eyebrow": "قوائم الانتظار",
      "lists.title": "سجّل الآن",
      "lists.lead": "قائمتان منفصلتان: لمن يبحث عن محترف، ولمن يقدّم خدمات.",
      "form.user_title": "أبحث عن محترف",
      "form.user_desc": "اترك بياناتك: سنُعلمك عندما يتوفر mOOslim.",
      "form.email": "البريد الإلكتروني *",
      "form.city": "المدينة *",
      "form.profession_type": "نوع المحترف *",
      "form.profession_ph": "مثال: طبيب نفسي، محامٍ، معلم قرآن…",
      "form.privacy_prefix": "لقد قرأت وأوافق على ",
      "form.privacy_link": "إشعار الخصوصية",
      "form.privacy_suffix": " *",
      "form.updates": "أريد أن أُبلَّغ بإطلاق mOOslim عبر البريد *",
      "form.user_submit": "أضفني إلى القائمة",
      "form.provider_title": "أقدّم خدماتي",
      "form.provider_desc": "انضم إلى قائمة المحترفين المؤسسين واحصل على أولوية عند الإطلاق.",
      "form.name": "الاسم *",
      "form.profession": "المهنة *",
      "form.phone": "الهاتف",
      "form.optional": "(اختياري)",
      "form.mode": "الطريقة *",
      "form.mode_placeholder": "اختر…",
      "form.mode_online": "أونلاين",
      "form.mode_presenza": "حضوري",
      "form.mode_both": "كلاهما",
      "form.albo": "رقم السجل المهني",
      "form.link": "رابط الموقع أو إنستغرام",
      "form.provider_submit": "سجّلني كمحترف",
      "faq.eyebrow": "الأسئلة الشائعة",
      "faq.title": "الأسئلة",
      "faq.q1": "كيف تتحققون من المحترفين؟",
      "faq.a1":
        "للمهن ذات السجل نتحقق من التسجيل في السجلات العامة ونبيّن تاريخ التحقق. كما نراجع الملفات بفعالية لتبقى مناسبة ومتسقة مع القيم الإسلامية للمجتمع.",
      "faq.q2": "كم التكلفة؟",
      "faq.a2": "مجاني لمن يبحث. لأوائل المحترفين نقدّم ملف مؤسس مجاني.",
      "faq.q3": "كيف تتعاملون مع بياناتي؟",
      "faq.a3":
        "نستخدم بياناتك فقط لقائمة الانتظار ولإعلامك بالإطلاق. يمكنك طلب الحذف في أي وقت عبر الكتابة إلى contact@mooslim.app.",
      "faq.q4": "من يمكنه التسجيل كمحترف؟",
      "faq.a4":
        "الجميع مرحّب بهم: من الطبيب إلى صاحب المشروع الصغير، ومن مقدّم الخدمة الحرفية إلى من بدأ للتو. نريدك جزءاً من مجتمعنا ونساعدك على النمو — فكلما كثرنا كان أفضل. كن جزءاً من التغيير وساهم في تقوية الأمة. للمهن ذات السجل نتحقق من التسجيل أيضاً.",
      "faq.q5": "متى يصدر التطبيق؟",
      "faq.a5":
        "نعمل على الإطلاق ونجمع أكبر عدد ممكن من المحترفين ليكون التطبيق مفيداً من اليوم الأول. انضم إلى قائمة الانتظار لتكون من أوائل من يصل — وشاركها: كل مشاركة تساعدنا على تحقيق هذا الحلم.",
      "footer.tagline": "محترفون تثق بهم، قريبون منك. في كل إيطاليا.",
      "footer.privacy": "الخصوصية",
      "read.start": "مرّر لقراءة الصفحة كاملة",
      "read.mid": "تابع التمرير",
      "read.near": "أنت تقترب من النهاية",
      "read.end": "لقد وصلت إلى النهاية",
      "err.email_required": "أدخل بريدك الإلكتروني.",
      "err.email_invalid": "أدخل بريداً صالحاً.",
      "err.city_required": "أدخل مدينتك.",
      "err.profession_type": "حدد نوع المحترف الذي تبحث عنه.",
      "err.privacy": "يجب قبول إشعار الخصوصية.",
      "err.updates": "ضع علامة لإعلامك بالإطلاق.",
      "err.name_required": "أدخل اسمك.",
      "err.profession_required": "أدخل مهنتك.",
      "err.mode_required": "اختر طريقة الخدمة.",
      "err.url_invalid": "أدخل رابطاً صالحاً (مثال https://…).",
      "err.form_check": "تحقق من الحقول المميزة وأعد المحاولة.",
      "form.sending": "جارٍ الإرسال…",
      "form.success_user": "تم التسجيل. سنُعلمك عند الإطلاق.",
      "form.success_provider": "تم التسجيل. شكراً لانضمامك للمؤسسين.",
      "form.error_generic": "حدث خطأ. حاول مرة أخرى لاحقاً.",
      "lang.it": "Italiano",
      "lang.en": "English",
      "lang.ar": "العربية",
      "lang.fr": "Français",
      "lang.de": "Deutsch",
    },
    fr: {
      "meta.title": "mOOslim | L’app pour la communauté musulmane en Italie",
      "meta.description":
        "Trouvez et réservez des professionnels et services de la communauté musulmane, partout en Italie et en ligne. Rejoignez la liste d’attente.",
      "a11y.skip": "Aller au contenu",
      "a11y.nav": "Principale",
      "a11y.menu_open": "Ouvrir le menu",
      "a11y.menu_close": "Fermer le menu",
      "a11y.lang": "Langue",
      "a11y.read_progress": "Progression de lecture de la page",
      "intro.label": "Chaque jour, dans les groupes…",
      "intro.skip": "Passer",
      "nav.why": "Pourquoi",
      "nav.categories": "Ce que vous trouvez",
      "nav.how": "Comment ça marche",
      "nav.waitlist": "Listes d’attente",
      "nav.faq": "FAQ",
      "nav.cta": "S’inscrire",
      "hero.eyebrow": "L’app qui construit l’Oumma italienne",
      "hero.title": "Des professionnels de confiance, à portée de clic.",
      "hero.lead":
        "mOOslim vous aide à trouver et réserver des professionnels et services de la communauté musulmane, partout en Italie et en ligne. Lancement à venir.",
      "hero.cta_seek": "Je cherche un professionnel",
      "hero.cta_offer": "Je suis un professionnel",
      "hero.hint_free": "Gratuit pour ceux qui cherchent",
      "hero.hint_founder": "Profil premium gratuit au début pour les premiers professionnels",
      "hero.chip_italy": "Partout en Italie",
      "hero.chip_online": "Aussi en ligne",
      "why.eyebrow": "Pourquoi mOOslim ?",
      "why.title": "Pourquoi mOOslim ?",
      "why.deen_title": "Unis par le Deen",
      "why.deen_body":
        "mOOslim naît d’une intention sincère : créer un espace pensé pour l’Oumma, où musulmans et professionnels peuvent se rencontrer, collaborer et offrir leurs services dans le respect des principes de l’Islam. Nous voulons contribuer à une économie plus consciente, fondée sur l’honnêteté, le respect et le bénéfice mutuel, en nous éloignant autant que possible de ce qui n’est pas halal.",
      "why.trust_title": "Confiance",
      "why.trust_body":
        "La confiance est un principe fondamental dans notre religion. C’est pourquoi nous favorisons la transparence, la responsabilité et l’équité, en mettant en avant des professionnels qui partagent une approche éthique de leur travail. Notre intention est de construire un espace où l’on se sent accueilli et où l’on peut s’appuyer sur les autres avec plus de sérénité.",
      "why.close_title": "Proximité",
      "why.close_body":
        "L’Oumma, c’est aussi le soutien mutuel. Nous voulons faciliter la recherche de professionnels, d’activités et de services qui respectent nos valeurs, encourager la collaboration entre musulmans et contribuer à une réseau solidaire dans toute l’Italie.",
      "why.ease_title": "Simplicité",
      "why.ease_body":
        "Nous cherchons à tout simplifier, car trouver un professionnel fiable ne devrait pas être compliqué. En quelques taps, vous découvrez des services, connaissez des professionnels et prenez contact — en gagnant du temps et en renforçant les liens au sein de notre communauté.",
      "cats.eyebrow": "Catégories",
      "cats.title": "Ce que vous pouvez trouver",
      "cats.lead":
        "Enfin, plus besoin de compromettre vos valeurs islamiques. Les professionnels sur mOOslim partagent vos valeurs et votre mode de vie.",
      "cats.health_title": "Santé et bien-être",
      "cats.health_body": "Psychologues, nutritionnistes et autres professionnels du bien-être",
      "cats.legal_title": "Juridique et fiscal",
      "cats.legal_body": "Avocats, experts-comptables, consultants du travail",
      "cats.study_title": "Études et langues",
      "cats.study_body": "Tuteurs, cours particuliers, traducteurs et médiateurs",
      "cats.islam_title": "Études islamiques",
      "cats.islam_body": "Enseignants de Coran, Fiqh et sciences islamiques",
      "cats.family_title": "Famille et événements",
      "cats.family_body":
        "Photographes, wedding planners et services pour les occasions importantes",
      "cats.more_title": "Et bien plus à venir",
      "cats.more_body": "De nouvelles catégories et professionnels s’ajouteront avec le temps",
      "how.eyebrow": "Comment ça marche",
      "how.title": "Cherchez, choisissez, réservez et recommandez",
      "how.lead": "Un parcours simple pour entrer en contact avec des professionnels de la communauté.",
      "how.s1_title": "Cherchez",
      "how.s1_body":
        "Trouvez le bon professionnel pour vos besoins, partout en Italie ou en ligne.",
      "how.s2_title": "Choisissez",
      "how.s2_body":
        "Consultez les profils, comparez disponibilités et modes de service, et lisez les avis de la community.",
      "how.s3_title": "Réservez",
      "how.s3_body": "Demandez un rendez-vous et recevez des mises à jour sur votre parcours.",
      "how.s4_title": "Recommandez",
      "how.s4_body":
        "Vous avez trouvé un professionnel de confiance ? Recommandez-le à la community : aidez les autres à choisir avec plus de sérénité.",
      "prov.eyebrow": "Pour les professionnels",
      "prov.title": "Rejoignez les premiers professionnels fondateurs",
      "prov.p1_title": "Profil gratuit",
      "prov.p1_body": "Activez le profil fondateur sans frais initiaux.",
      "prov.p2_title": "Montrez vos services",
      "prov.p2_body": "Présentez clairement votre offre pour être trouvé immédiatement.",
      "prov.p3_title": "Acceptez les réservations",
      "prov.p3_body": "Recevez les demandes et confirmez les rendez-vous de la community.",
      "prov.p4_title": "Élargissez votre portée",
      "prov.p4_body": "Touchez des personnes dans toute l’Italie, en présentiel et en ligne.",
      "prov.p5_title": "Visibilité prioritaire",
      "prov.p5_body": "Apparaissez parmi les premiers profils au lancement.",
      "prov.p6_title": "Avis à double sens",
      "prov.p6_body":
        "Vous pouvez noter le client et lire ses avis : une confiance dans les deux sens.",
      "prov.cta": "S’inscrire comme professionnel",
      "lists.eyebrow": "Listes d’attente",
      "lists.title": "Inscrivez-vous maintenant",
      "lists.lead":
        "Deux listes distinctes : une pour ceux qui cherchent un professionnel, une pour ceux qui offrent des services.",
      "form.user_title": "Je cherche un professionnel",
      "form.user_desc":
        "Laissez vos coordonnées : nous vous préviendrons quand mOOslim sera disponible.",
      "form.email": "E-mail *",
      "form.city": "Ville *",
      "form.profession_type": "Type de professionnel *",
      "form.profession_ph": "Ex. psychologue, avocat, enseignant de Coran…",
      "form.privacy_prefix": "J’ai lu et j’accepte l’",
      "form.privacy_link": "information sur la confidentialité",
      "form.privacy_suffix": " *",
      "form.updates": "Je souhaite être informé du lancement de mOOslim par e-mail *",
      "form.user_submit": "M’inscrire à la liste",
      "form.provider_title": "J’offre mes services",
      "form.provider_desc":
        "Rejoignez la liste des professionnels fondateurs et bénéficiez d’une priorité au lancement.",
      "form.name": "Nom *",
      "form.profession": "Profession *",
      "form.phone": "Téléphone",
      "form.optional": "(facultatif)",
      "form.mode": "Mode *",
      "form.mode_placeholder": "Sélectionnez…",
      "form.mode_online": "En ligne",
      "form.mode_presenza": "En présentiel",
      "form.mode_both": "Les deux",
      "form.albo": "Numéro d’ordre",
      "form.link": "Lien site ou Instagram",
      "form.provider_submit": "M’inscrire comme professionnel",
      "faq.eyebrow": "Questions fréquentes",
      "faq.title": "FAQ",
      "faq.q1": "Comment vérifiez-vous les professionnels ?",
      "faq.a1":
        "Pour les professions réglementées, nous vérifions l’inscription aux registres publics et indiquons la date du contrôle. Nous examinons aussi activement les profils pour qu’ils restent appropriés et cohérents avec les valeurs islamiques de la community.",
      "faq.q2": "Combien ça coûte ?",
      "faq.a2":
        "C’est gratuit pour ceux qui cherchent. Aux premiers professionnels, nous offrons un profil fondateur gratuit.",
      "faq.q3": "Comment traitez-vous mes données ?",
      "faq.a3":
        "Nous utilisons vos données uniquement pour la liste d’attente et pour vous prévenir du lancement. Vous pouvez en demander la suppression à tout moment en écrivant à contact@mooslim.app.",
      "faq.q4": "Qui peut s’inscrire comme professionnel ?",
      "faq.a4":
        "Tout le monde est le bienvenu : du médecin au petit entrepreneur, de l’artisan à celui qui démarre. Nous voulons que vous fassiez partie de notre community et vous aider à grandir — parce que plus nous sommes, mieux c’est. Faites partie du changement et aidez à renforcer l’oumma. Pour les professions réglementées, nous vérifions tout de même l’inscription.",
      "faq.q5": "Quand sort l’app ?",
      "faq.a5":
        "Nous travaillons au lancement et rassemblons autant de professionnels que possible pour que l’app soit utile dès le premier jour. Inscrivez-vous à la liste d’attente pour être parmi les premiers — et partagez-la : chaque partage nous aide à faire de ce rêve une réalité.",
      "footer.tagline": "Des professionnels de confiance, près de vous. Partout en Italie.",
      "footer.privacy": "Confidentialité",
      "read.start": "Faites défiler pour lire toute la page",
      "read.mid": "Continuez à faire défiler",
      "read.near": "Vous arrivez bientôt à la fin",
      "read.end": "Vous avez atteint la fin",
      "err.email_required": "Saisissez votre e-mail.",
      "err.email_invalid": "Saisissez un e-mail valide.",
      "err.city_required": "Saisissez votre ville.",
      "err.profession_type": "Indiquez le type de professionnel recherché.",
      "err.privacy": "Vous devez accepter l’information sur la confidentialité.",
      "err.updates": "Cochez la case pour être informé du lancement.",
      "err.name_required": "Saisissez votre nom.",
      "err.profession_required": "Saisissez votre profession.",
      "err.mode_required": "Sélectionnez le mode de service.",
      "err.url_invalid": "Saisissez une URL valide (ex. https://…).",
      "err.form_check": "Vérifiez les champs surlignés et réessayez.",
      "form.sending": "Envoi en cours…",
      "form.success_user": "Inscription reçue. Nous vous préviendrons au lancement.",
      "form.success_provider": "Inscription reçue. Merci de rejoindre les fondateurs.",
      "form.error_generic": "Une erreur s’est produite. Réessayez bientôt.",
      "lang.it": "Italiano",
      "lang.en": "English",
      "lang.ar": "العربية",
      "lang.fr": "Français",
      "lang.de": "Deutsch",
    },
    de: {
      "meta.title": "mOOslim | Die App für die muslimische Community in Italien",
      "meta.description":
        "Finde und buche Fachleute und Dienste der muslimischen Community in ganz Italien und online. Trag dich auf die Warteliste ein.",
      "a11y.skip": "Zum Inhalt springen",
      "a11y.nav": "Hauptnavigation",
      "a11y.menu_open": "Menü öffnen",
      "a11y.menu_close": "Menü schließen",
      "a11y.lang": "Sprache",
      "a11y.read_progress": "Lesefortschritt der Seite",
      "intro.label": "Jeden Tag, in den Gruppen…",
      "intro.skip": "Überspringen",
      "nav.why": "Warum",
      "nav.categories": "Was du findest",
      "nav.how": "So funktioniert’s",
      "nav.waitlist": "Wartelisten",
      "nav.faq": "FAQ",
      "nav.cta": "Mitmachen",
      "hero.eyebrow": "Die App, die die italienische Ummah aufbaut",
      "hero.title": "Vertrauenswürdige Fachleute, nur einen Klick entfernt.",
      "hero.lead":
        "mOOslim hilft dir, Fachleute und Dienste der muslimischen Community in ganz Italien und online zu finden und zu buchen. Launch kommt bald.",
      "hero.cta_seek": "Ich suche einen Fachmann",
      "hero.cta_offer": "Ich bin Fachmann",
      "hero.hint_free": "Kostenlos für Suchende",
      "hero.hint_founder": "Premium-Profil anfangs kostenlos für die ersten Fachleute",
      "hero.chip_italy": "In ganz Italien",
      "hero.chip_online": "Auch online",
      "why.eyebrow": "Warum mOOslim?",
      "why.title": "Warum mOOslim?",
      "why.deen_title": "Vereint durch den Deen",
      "why.deen_body":
        "mOOslim entsteht aus einer aufrichtigen Absicht: einen Raum für die Ummah zu schaffen, in dem Muslime und Fachleute sich begegnen, zusammenarbeiten und ihre Dienste im Einklang mit den Prinzipien des Islam anbieten können. Wir wollen zu einer bewussteren Wirtschaft beitragen, gegründet auf Ehrlichkeit, Respekt und gegenseitigem Nutzen — und uns möglichst von dem fernhalten, was nicht halal ist.",
      "why.trust_title": "Vertrauen",
      "why.trust_body":
        "Vertrauen ist ein Grundprinzip in unserer Religion. Deshalb fördern wir Transparenz, Verantwortung und Fairness und heben Fachleute hervor, die einen ethischen Ansatz in ihrer Arbeit teilen. Unsere Absicht ist ein Raum, in dem man sich willkommen fühlt und sich mit mehr Ruhe auf andere verlassen kann.",
      "why.close_title": "Nähe",
      "why.close_body":
        "Die Ummah ist auch gegenseitige Unterstützung. Wir wollen es leichter machen, Fachleute, Angebote und Dienste zu finden, die unsere Werte achten, die Zusammenarbeit unter Muslimen fördern und ein solidarisches Netzwerk in ganz Italien wachsen lassen.",
      "why.ease_title": "Einfachheit",
      "why.ease_body":
        "Wir wollen alles einfacher machen, denn einen zuverlässigen Fachmann zu finden sollte nicht kompliziert sein. In wenigen Tipps entdeckst du Angebote, lernst Fachleute kennen und nimmst Kontakt auf — sparst Zeit und stärkst die Bindungen in unserer Community.",
      "cats.eyebrow": "Kategorien",
      "cats.title": "Was du finden kannst",
      "cats.lead":
        "Endlich musst du deine islamischen Werte nicht mehr kompromittieren. Fachleute auf mOOslim teilen deine Werte und deinen Lebensstil.",
      "cats.health_title": "Gesundheit & Wohlbefinden",
      "cats.health_body": "Psychologen, Ernährungsberater und weitere Fachleute für Wohlbefinden",
      "cats.legal_title": "Recht & Steuern",
      "cats.legal_body": "Anwälte, Steuerberater, Arbeitsberater",
      "cats.study_title": "Lernen & Sprachen",
      "cats.study_body": "Tutoren, Nachhilfe, Übersetzer und Mediatoren",
      "cats.islam_title": "Islamische Studien",
      "cats.islam_body": "Lehrer für Koran, Fiqh und islamische Wissenschaften",
      "cats.family_title": "Familie & Events",
      "cats.family_body": "Fotografen, Wedding Planner und Dienste für wichtige Anlässe",
      "cats.more_title": "Und vieles mehr kommt",
      "cats.more_body": "Neue Kategorien und Fachleute kommen mit der Zeit dazu",
      "how.eyebrow": "So funktioniert’s",
      "how.title": "Suchen, wählen, buchen und empfehlen",
      "how.lead": "Ein einfacher Weg, um mit Fachleuten der Community in Kontakt zu treten.",
      "how.s1_title": "Suchen",
      "how.s1_body": "Finde den richtigen Fachmann für deine Bedürfnisse, in ganz Italien oder online.",
      "how.s2_title": "Wählen",
      "how.s2_body":
        "Sieh dir Profile an, vergleiche Verfügbarkeit und Serviceart und lies Bewertungen der Community.",
      "how.s3_title": "Buchen",
      "how.s3_body": "Bitte um einen Termin und erhalte Updates zu deinem Weg.",
      "how.s4_title": "Empfehlen",
      "how.s4_body":
        "Einen Fachmann gefunden, dem du vertraust? Empfiehl ihn der Community und hilf anderen, mit mehr Ruhe zu wählen.",
      "prov.eyebrow": "Für Fachleute",
      "prov.title": "Werde einer der ersten Gründer-Fachleute",
      "prov.p1_title": "Kostenloses Profil",
      "prov.p1_body": "Aktiviere das Gründerprofil ohne Anfangskosten.",
      "prov.p2_title": "Zeige deine Dienste",
      "prov.p2_body": "Stelle klar dar, was du anbietest, damit Suchende dich sofort finden.",
      "prov.p3_title": "Termine annehmen",
      "prov.p3_body": "Erhalte Anfragen und bestätige Termine aus der Community.",
      "prov.p4_title": "Reichweite erweitern",
      "prov.p4_body": "Erreiche Menschen in ganz Italien, vor Ort und online.",
      "prov.p5_title": "Prioritäre Sichtbarkeit",
      "prov.p5_body": "Erscheine unter den ersten Profilen beim Launch.",
      "prov.p6_title": "Gegenseitige Bewertungen",
      "prov.p6_body":
        "Du kannst den Kunden bewerten und seine Bewertungen lesen: Vertrauen in beide Richtungen.",
      "prov.cta": "Als Fachmann anmelden",
      "lists.eyebrow": "Wartelisten",
      "lists.title": "Jetzt eintragen",
      "lists.lead":
        "Zwei getrennte Listen: eine für Menschen, die einen Fachmann suchen, eine für Menschen, die Dienste anbieten.",
      "form.user_title": "Ich suche einen Fachmann",
      "form.user_desc": "Hinterlasse deine Kontakte: Wir benachrichtigen dich, wenn mOOslim verfügbar ist.",
      "form.email": "E-Mail *",
      "form.city": "Stadt *",
      "form.profession_type": "Art des Fachmanns *",
      "form.profession_ph": "Z. B. Psychologe, Anwalt, Koranlehrer…",
      "form.privacy_prefix": "Ich habe die ",
      "form.privacy_link": "Datenschutzerklärung",
      "form.privacy_suffix": " gelesen und akzeptiere sie *",
      "form.updates": "Ich möchte per E-Mail über den Launch von mOOslim informiert werden *",
      "form.user_submit": "Zur Liste anmelden",
      "form.provider_title": "Ich biete meine Dienste an",
      "form.provider_desc":
        "Tritt der Liste der Gründer-Fachleute bei und erhalte Priorität beim Launch.",
      "form.name": "Name *",
      "form.profession": "Beruf *",
      "form.phone": "Telefon",
      "form.optional": "(optional)",
      "form.mode": "Modus *",
      "form.mode_placeholder": "Auswählen…",
      "form.mode_online": "Online",
      "form.mode_presenza": "Vor Ort",
      "form.mode_both": "Beides",
      "form.albo": "Register-Nummer",
      "form.link": "Website- oder Instagram-Link",
      "form.provider_submit": "Als Fachmann anmelden",
      "faq.eyebrow": "Häufige Fragen",
      "faq.title": "FAQ",
      "faq.q1": "Wie prüft ihr Fachleute?",
      "faq.a1":
        "Bei Berufen mit Register prüfen wir die Eintragung in öffentlichen Registern und zeigen das Prüfdatum. Außerdem prüfen wir Profile aktiv, damit sie angemessen und mit den islamischen Werten der Community vereinbar bleiben.",
      "faq.q2": "Was kostet es?",
      "faq.a2":
        "Für Suchende ist es kostenlos. Den ersten Fachleuten bieten wir ein kostenloses Gründerprofil.",
      "faq.q3": "Wie behandelt ihr meine Daten?",
      "faq.a3":
        "Wir nutzen deine Daten nur für die Warteliste und um dich über den Launch zu informieren. Du kannst jederzeit die Löschung verlangen, indem du an contact@mooslim.app schreibst.",
      "faq.q4": "Wer kann sich als Fachmann anmelden?",
      "faq.a4":
        "Alle sind willkommen: vom Arzt bis zum Kleinunternehmer, vom Handwerker bis zu dem, der gerade startet. Wir wollen dich in unserer Community und dir beim Wachsen helfen — denn je mehr wir sind, desto besser. Sei Teil der Veränderung und stärke die Ummah. Bei Berufen mit Register prüfen wir die Eintragung trotzdem.",
      "faq.q5": "Wann startet die App?",
      "faq.a5":
        "Wir arbeiten am Launch und sammeln so viele Fachleute wie möglich, damit die App vom ersten Tag an nützlich ist. Trag dich auf die Warteliste ein, um unter den Ersten zu sein — und teile sie: jedes Teilen hilft, diesen Traum wahr werden zu lassen.",
      "footer.tagline": "Vertrauenswürdige Fachleute, nah bei dir. In ganz Italien.",
      "footer.privacy": "Datenschutz",
      "read.start": "Scrolle, um die ganze Seite zu lesen",
      "read.mid": "Weiter scrollen",
      "read.near": "Du bist fast am Ende",
      "read.end": "Du hast das Ende erreicht",
      "err.email_required": "Gib deine E-Mail ein.",
      "err.email_invalid": "Gib eine gültige E-Mail ein.",
      "err.city_required": "Gib deine Stadt ein.",
      "err.profession_type": "Gib an, welche Art von Fachmann du suchst.",
      "err.privacy": "Du musst die Datenschutzerklärung akzeptieren.",
      "err.updates": "Aktiviere das Kästchen, um über den Launch informiert zu werden.",
      "err.name_required": "Gib deinen Namen ein.",
      "err.profession_required": "Gib deinen Beruf ein.",
      "err.mode_required": "Wähle den Servicemodus.",
      "err.url_invalid": "Gib eine gültige URL ein (z. B. https://…).",
      "err.form_check": "Prüfe die markierten Felder und versuche es erneut.",
      "form.sending": "Wird gesendet…",
      "form.success_user": "Anmeldung erhalten. Wir benachrichtigen dich beim Launch.",
      "form.success_provider": "Anmeldung erhalten. Danke, dass du den Gründern beitrittst.",
      "form.error_generic": "Etwas ist schiefgelaufen. Bitte versuche es später erneut.",
      "lang.it": "Italiano",
      "lang.en": "English",
      "lang.ar": "العربية",
      "lang.fr": "Français",
      "lang.de": "Deutsch",
    },
  };

  var current = "it";

  function t(key) {
    var pack = STRINGS[current] || STRINGS.it;
    if (pack[key] != null) return pack[key];
    if (STRINGS.it[key] != null) return STRINGS.it[key];
    return key;
  }

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || "it").toLowerCase();
    if (nav.indexOf("ar") === 0) return "ar";
    if (nav.indexOf("fr") === 0) return "fr";
    if (nav.indexOf("de") === 0) return "de";
    if (nav.indexOf("en") === 0) return "en";
    return "it";
  }

  function applyMeta() {
    document.title = t("meta.title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t("meta.title"));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t("meta.description"));
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", t("meta.title"));
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", t("meta.description"));
  }

  function applyDom() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (!key) return;
      el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (!key) return;
      el.setAttribute("aria-label", t(key));
    });
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "it";
    current = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("is-rtl", lang === "ar");
    /* RTL can leave a stale horizontal scroll offset from prior layout */
    window.scrollTo(0, window.scrollY || 0);

    applyMeta();
    applyDom();

    var code = document.getElementById("lang-current");
    if (code) code.textContent = lang.toUpperCase();

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    var progress = document.getElementById("read-progress");
    if (progress) progress.setAttribute("aria-label", t("a11y.read_progress"));

    document.dispatchEvent(
      new CustomEvent("mooslim:langchange", { detail: { lang: lang } })
    );
  }

  function initLangSwitch() {
    var root = document.getElementById("lang-switch");
    if (!root) return;
    var btn = document.getElementById("lang-switch-btn");
    var menu = document.getElementById("lang-switch-menu");
    if (!btn || !menu) return;

    function close() {
      btn.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    }

    function open() {
      btn.setAttribute("aria-expanded", "true");
      menu.hidden = false;
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menu.hidden) open();
      else close();
    });

    menu.querySelectorAll("[data-lang]").forEach(function (option) {
      option.addEventListener("click", function () {
        setLang(option.getAttribute("data-lang"));
        close();
      });
    });

    document.addEventListener("click", function () {
      close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  window.MOOSLIM_I18N = {
    t: t,
    setLang: setLang,
    getLang: function () {
      return current;
    },
    supported: SUPPORTED.slice(),
  };

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitch();
    setLang(detectLang());
  });
})();
