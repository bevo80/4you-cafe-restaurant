(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const html = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

  html.classList.add("js");

  let scrollFrame = 0;
  const updateScrollChrome = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      const maxScroll = Math.max(1, html.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      html.style.setProperty("--scroll-progress", `${progress * 100}%`);
      $(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 12);
      scrollFrame = 0;
    });
  };
  window.addEventListener("scroll", updateScrollChrome, { passive: true });
  window.addEventListener("resize", updateScrollChrome, { passive: true });
  updateScrollChrome();

  /* ---------------------------------------------------------------- i18n */
  const I18N = {
    ar: {
      "skip": "تخطَّ إلى المحتوى",
      "nav.label": "التنقل الرئيسي",
      "nav.home": "الرئيسية",
      "nav.menu": "المنيو",
      "nav.reserve": "حجز طاولة",
      "lang.switch": "EN",
      "lang.switchAria": "EN — التبديل إلى الإنجليزية",
      "cta.book": "احجز طاولة",
      "cta.explore": "اكتشف المنيو",
      "nav.toggle": "القائمة",
      "home.eyebrow": "مقهى ومطعم · مصر الجديدة",
      "home.heroAlt": "طاولة طعام بإضاءة دافئة في 4YOU",
      "home.storyAlt": "يدا طاهٍ تزيّن طبقًا",
      "sig.1.name": "تشيكن مادنس",
      "sig.1.cat": "أطباق الدجاج",
      "sig.2.name": "بيتزا سلامي",
      "sig.2.cat": "البيتزا",
      "sig.3.name": "فيليه مشروم",
      "sig.3.cat": "أطباق اللحوم",
      "sig.4.name": "ميلك شيك لوتس",
      "sig.4.cat": "الميلك شيك",
      "sig.5.name": "فور يو كوكتيل",
      "sig.5.cat": "الكوكتيل",
      "sig.6.name": "أم علي",
      "sig.6.cat": "الحلويات",
      "home.title": "تجربة بطعم مختلف",
      "home.lede": "من قهوة الصباح إلى عشاء العائلة، أكثر من 180 صنفًا في قائمة واحدة.",
      "home.signature.eyebrow": "من القائمة",
      "home.signature.title": "أطباق تستحق التجربة",
      "home.signature.link": "شاهد القائمة كاملة",
      "home.story.eyebrow": "في 4YOU",
      "home.story.title": "قائمة واحدة، مزاج لكل وقت",
      "home.story.body": "عشرون قسمًا و183 صنفًا: من الشوربة والسلطات إلى البيتزا والمشاوي والقهوة والحلويات. اختر ما يناسبك، ودع الباقي علينا.",
      "home.story.link": "استكشف الأقسام",
      "home.stats.items": "صنفًا",
      "home.stats.categories": "قسمًا",
      "home.reserve.eyebrow": "حجز الطاولات",
      "home.reserve.title": "احجز طاولتك",
      "home.reserve.body": "اختر التاريخ والوقت وعدد الضيوف، وسنراجع طلبك ونؤكده يدويًا.",
      "home.reserve.date": "التاريخ",
      "home.reserve.time": "الوقت",
      "home.reserve.guests": "الضيوف",
      "home.reserve.submit": "متابعة الحجز",
      "home.reserve.note": "طلب حجز فقط — لا يتم تأكيده تلقائيًا.",
      "home.visit.eyebrow": "زورونا",
      "home.visit.title": "مصر الجديدة، القاهرة",
      "home.visit.address": "العنوان",
      "home.visit.directions": "الاتجاهات على الخريطة",
      "home.visit.cardTitle": "الحجز والتأكيد",
      "home.visit.cardBody": "كل طلب حجز يمر بمراجعة يدوية، ويبقى معلقًا حتى تؤكد الإدارة استلام التأمين.",
      "menu.eyebrow": "القائمة",
      "menu.title": "قائمتنا",
      "menu.lede": "183 صنفًا في 20 قسمًا — من الشوربة إلى الشيشة. الأسعار بالجنيه المصري.",
      "menu.search": "ابحث عن صنف…",
      "menu.all": "كل الأصناف",
      "menu.of": "من",
      "menu.emptyTitle": "لا نتائج مطابقة",
      "menu.emptyBody": "جرّب كلمة أخرى أو اختر قسمًا مختلفًا.",
      "menu.item": "صنف",
      "reserve.eyebrow": "حجز الطاولات",
      "reserve.title": "احجز طاولتك",
      "reserve.lede": "أرسل طلبك الآن؛ تُؤكد الحجوزات يدويًا بعد مراجعة التأمين.",
      "reserve.date": "التاريخ",
      "reserve.time": "الوقت",
      "reserve.guests": "عدد الضيوف",
      "reserve.name": "الاسم",
      "reserve.namePh": "الاسم بالكامل",
      "reserve.notes": "ملاحظات",
      "reserve.notesPh": "أي تفاصيل إضافية (اختياري)",
      "reserve.payerPhone": "رقم هاتف الدافع",
      "reserve.payerPhonePh": "01xxxxxxxxx",
      "reserve.payerPhoneHint": "يظهر عند تفعيله من الإدارة",
      "reserve.screenshot": "إثبات التحويل",
      "reserve.screenshotHint": "صورة التحويل — تظهر عند تفعيلها",
      "reserve.chooseFile": "اختر صورة التحويل",
      "reserve.noFile": "لم يتم اختيار ملف",
      "reserve.adminTag": "إعداد الإدارة",
      "reserve.depositTitle": "تأمين الحجز",
      "reserve.amount": "المبلغ",
      "reserve.amountPending": "يُحدد من الإدارة",
      "reserve.receiving": "رقم الاستلام",
      "reserve.depositNote": "حوّل قيمة التأمين على الرقم أعلاه، ثم أرفق صورة التحويل. يبقى الطلب معلقًا حتى تراجع الإدارة الدفع.",
      "reserve.summary": "ملخص الطلب",
      "reserve.summaryEmpty": "اختر التاريخ والوقت وعدد الضيوف.",
      "reserve.submit": "إرسال طلب الحجز",
      "reserve.formNote": "نموذج محلي تجريبي؛ يُحفظ الطلب في هذا المتصفح ويظهر في صندوق الإدارة التجريبي.",
      "reserve.resultTitle": "تم تسجيل الطلب (نموذج)",
      "reserve.resultBody": "تم حفظ طلبك في نموذج العرض المحلي بحالة انتظار المراجعة. لا يُعد الحجز مؤكدًا حتى تراجعه الإدارة يدويًا.",
      "reserve.resultNote": "حُفظ الطلب في هذا المتصفح فقط، ولن يظهر على أجهزة أخرى.",
      "reserve.newRequest": "طلب آخر",
      "reserve.step1": "تم الإرسال",
      "reserve.step1Body": "وصل طلبك إلى الإدارة.",
      "reserve.step2": "مراجعة الدفع",
      "reserve.step2Body": "تتحقق الإدارة من التحويل.",
      "reserve.step3": "تأكيد الحجز",
      "reserve.step3Body": "يتم تأكيد الطلب يدويًا.",
      "map.eyebrow": "موقعنا",
      "map.title": "على الخريطة",
      "map.city": "مصر الجديدة، القاهرة",
      "map.note": "افتح الموقع في خرائط جوجل للحصول على الاتجاهات.",
      "map.open": "افتح في خرائط جوجل",
      "map.titleAttr": "خريطة موقع 4YOU على خرائط جوجل",
      "footer.tagline": "مقهى ومطعم في قلب مصر الجديدة.",
      "footer.prototype": "نموذج تصميم أولي — بيانات المنيو من الموقع الحالي، والمواعيد للعرض فقط.",
      "footer.credits": "مصادر الصور",
      "footer.rights": "© 4YOU Cafe & Restaurant",
      "common.guests": "ضيوف",
      "common.guestOne": "ضيف واحد",
      "common.guestTwo": "ضيفان",
    },
    en: {
      "skip": "Skip to content",
      "nav.label": "Main navigation",
      "nav.home": "Home",
      "nav.menu": "Menu",
      "nav.reserve": "Reserve",
      "lang.switch": "عربي",
      "lang.switchAria": "عربي — Switch to Arabic",
      "cta.book": "Book a table",
      "cta.explore": "Explore the menu",
      "nav.toggle": "Menu",
      "home.eyebrow": "Cafe & Restaurant · Heliopolis",
      "home.heroAlt": "A warmly lit dining table at 4YOU",
      "home.storyAlt": "A chef's hands plating a dish",
      "sig.1.name": "Chicken Madness",
      "sig.1.cat": "Chicken dishes",
      "sig.2.name": "Salami pizza",
      "sig.2.cat": "Pizza",
      "sig.3.name": "Mushroom fillet",
      "sig.3.cat": "Meat dishes",
      "sig.4.name": "Lotus milkshake",
      "sig.4.cat": "Milkshakes",
      "sig.5.name": "4YOU cocktail",
      "sig.5.cat": "Cocktails",
      "sig.6.name": "Om Ali",
      "sig.6.cat": "Desserts",
      "home.title": "A taste worth remembering",
      "home.lede": "From morning coffee to family dinner — more than 180 dishes on one menu.",
      "home.signature.eyebrow": "From the menu",
      "home.signature.title": "Dishes worth trying",
      "home.signature.link": "See the full menu",
      "home.story.eyebrow": "At 4YOU",
      "home.story.title": "One menu, a mood for every moment",
      "home.story.body": "Twenty categories and 183 dishes — from soups and salads to pizza, grills, coffee, and desserts. Choose what suits you; we will take care of the rest.",
      "home.story.link": "Explore the categories",
      "home.stats.items": "dishes",
      "home.stats.categories": "categories",
      "home.reserve.eyebrow": "Table reservations",
      "home.reserve.title": "Book your table",
      "home.reserve.body": "Choose a date, time, and party size; we will review and confirm your request manually.",
      "home.reserve.date": "Date",
      "home.reserve.time": "Time",
      "home.reserve.guests": "Guests",
      "home.reserve.submit": "Continue",
      "home.reserve.note": "A request only — it is not confirmed automatically.",
      "home.visit.eyebrow": "Visit us",
      "home.visit.title": "Heliopolis, Cairo",
      "home.visit.address": "Address",
      "home.visit.directions": "Directions on the map",
      "home.visit.cardTitle": "Reservations & confirmation",
      "home.visit.cardBody": "Every request goes through manual review and stays pending until the team confirms the deposit.",
      "menu.eyebrow": "The menu",
      "menu.title": "Our menu",
      "menu.lede": "183 dishes across 20 categories — from soup to shisha. Prices in Egyptian pounds.",
      "menu.search": "Search dishes…",
      "menu.all": "All items",
      "menu.of": "of",
      "menu.emptyTitle": "No matching dishes",
      "menu.emptyBody": "Try another word or choose a different category.",
      "menu.item": "items",
      "reserve.eyebrow": "Table reservations",
      "reserve.title": "Book your table",
      "reserve.lede": "Send your request now; bookings are confirmed manually after the deposit is reviewed.",
      "reserve.date": "Date",
      "reserve.time": "Time",
      "reserve.guests": "Party size",
      "reserve.name": "Name",
      "reserve.namePh": "Full name",
      "reserve.notes": "Notes",
      "reserve.notesPh": "Anything else we should know (optional)",
      "reserve.payerPhone": "Payer phone",
      "reserve.payerPhonePh": "01xxxxxxxxx",
      "reserve.payerPhoneHint": "Shown when enabled by the team",
      "reserve.screenshot": "Transfer proof",
      "reserve.screenshotHint": "Transfer screenshot — shown when enabled",
      "reserve.chooseFile": "Choose the transfer screenshot",
      "reserve.noFile": "No file chosen",
      "reserve.adminTag": "Admin setting",
      "reserve.depositTitle": "Reservation deposit",
      "reserve.amount": "Amount",
      "reserve.amountPending": "Set by the team",
      "reserve.receiving": "Receiving number",
      "reserve.depositNote": "Transfer the deposit to the number above, then attach the screenshot. The request stays pending until the team reviews the payment.",
      "reserve.summary": "Request summary",
      "reserve.summaryEmpty": "Choose a date, time, and party size.",
      "reserve.submit": "Send reservation request",
      "reserve.formNote": "Local demo only: this request is stored in this browser and appears in its demo admin inbox.",
      "reserve.resultTitle": "Request recorded (prototype)",
      "reserve.resultBody": "Your request is saved in this local demo and is awaiting review. It is not confirmed until a manager reviews it manually.",
      "reserve.resultNote": "This request is stored only in this browser and will not appear on other devices.",
      "reserve.newRequest": "New request",
      "reserve.step1": "Submitted",
      "reserve.step1Body": "Your request reaches the team.",
      "reserve.step2": "Payment review",
      "reserve.step2Body": "The team verifies the transfer.",
      "reserve.step3": "Booking confirmed",
      "reserve.step3Body": "The request is confirmed manually.",
      "map.eyebrow": "Find us",
      "map.title": "On the map",
      "map.city": "Heliopolis, Cairo",
      "map.note": "Open the location in Google Maps for directions.",
      "map.open": "Open in Google Maps",
      "map.titleAttr": "4YOU location on Google Maps",
      "footer.tagline": "A cafe and restaurant in the heart of Heliopolis.",
      "footer.prototype": "Design prototype — menu data from the current site; time slots are for display only.",
      "footer.credits": "Photo credits",
      "footer.rights": "© 4YOU Cafe & Restaurant",
      "common.guests": "guests",
      "common.guestOne": "1 guest",
      "common.guestTwo": "2 guests",
    },
  };

  const LANG_KEY = "4you-lang";
  let lang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";
  let refreshSummary = () => {};
  let refreshResult = () => {};

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;

  const price = (value) => `${Number(value).toFixed(2)} ${lang === "ar" ? "جنيه" : "EGP"}`;

  const partyLabel = (n) => {
    const value = Number(n);
    if (lang === "ar") {
      if (value === 1) return I18N.ar["common.guestOne"];
      if (value === 2) return I18N.ar["common.guestTwo"];
      return `${value} ${I18N.ar["common.guests"]}`;
    }
    return `${value} ${value === 1 ? "guest" : "guests"}`;
  };

  const itemCountLabel = (count) => {
    if (lang === "en") return `${count} ${count === 1 ? "item" : "items"}`;
    if (count === 1) return "صنف واحد";
    if (count === 2) return "صنفان";
    if (count >= 3 && count <= 10) return `${count} أصناف`;
    return `${count} صنفًا`;
  };

  const timeLabel = (value) => {
    const [h, m] = value.split(":").map(Number);
    const date = new Date(2026, 0, 1, h, m);
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  };

  const dateLabel = (value) => {
    if (!value) return "";
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date);
  };

  /* ------------------------------------------------------------- Nav */
  const navToggle = $(".nav-toggle");
  const siteNav = $("#site-nav");

  function closeNav() {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.dataset.open = "false";
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      siteNav.dataset.open = String(!open);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", (event) => {
      if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
    });
  }

  /* ------------------------------------------------------- Translations */
  const applyStaticTranslations = () => {
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    $$("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    $$("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    $$("[data-price]").forEach((el) => {
      el.textContent = price(el.dataset.price);
    });

    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    const toggle = $("[data-lang-toggle]");
    if (toggle) {
      toggle.textContent = t("lang.switch");
      toggle.setAttribute("aria-label", t("lang.switchAria"));
    }

    const titles = {
      home: lang === "ar" ? "4YOU Cafe & Restaurant | المنيو والحجز" : "4YOU Cafe & Restaurant | Menu & Reservations",
      menu: lang === "ar" ? "قائمتنا | 4YOU" : "Our menu | 4YOU",
      reserve: lang === "ar" ? "حجز طاولة | 4YOU" : "Reserve a table | 4YOU",
    };
    document.title = titles[document.body.dataset.page] || titles.home;
  };

  /* ------------------------------------------------------------ Reveal */
  const reveals = $$(".reveal");
  const showReveal = (el) => el.classList.add("is-visible");

  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showReveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach(showReveal);
  }

  // Keyboard focus must never land on content that is still transparent.
  document.addEventListener("focusin", (event) => {
    const panel = event.target.closest ? event.target.closest(".reveal") : null;
    if (panel) showReveal(panel);
  });

  /* ------------------------------------------- Signature card spotlight */
  const signatureGrid = $(".signature-grid");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (signatureGrid) {
    let spotFrame = 0;
    let spotEvent = null;

    signatureGrid.addEventListener(
      "pointermove",
      (event) => {
        if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse") return;
        spotEvent = event;
        if (spotFrame) return;
        spotFrame = window.requestAnimationFrame(() => {
          spotFrame = 0;
          if (!spotEvent) return;
          const card = spotEvent.target.closest(".signature-item");
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${spotEvent.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${spotEvent.clientY - rect.top}px`);
          card.classList.add("is-lit");
        });
      },
      { passive: true }
    );

    signatureGrid.addEventListener("pointerleave", () => {
      spotEvent = null;
      $$(".signature-item.is-lit", signatureGrid).forEach((card) => card.classList.remove("is-lit"));
    });
  }

  /* --------------------------------------------------------- Time slots */
  const SLOTS = [];
  for (let hour = 12; hour <= 23; hour += 1) {
    SLOTS.push(`${String(hour).padStart(2, "0")}:00`);
    if (hour !== 23) SLOTS.push(`${String(hour).padStart(2, "0")}:30`);
  }

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;
  $$('input[type="date"]').forEach((input) => {
    input.min = todayIso;
  });

  function fillTimeSelect(select) {
    if (!select) return;
    const placeholderText = lang === "ar" ? "اختر الوقت" : "Choose a time";
    if (select.dataset.filled === "true") {
      Array.from(select.options).forEach((option) => {
        option.textContent = option.value ? timeLabel(option.value) : placeholderText;
      });
      return;
    }
    const current = select.value;
    select.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = placeholderText;
    select.append(placeholder);
    SLOTS.forEach((slot) => {
      const option = document.createElement("option");
      option.value = slot;
      option.textContent = timeLabel(slot);
      select.append(option);
    });
    select.dataset.filled = "true";
    if (current) select.value = current;
  }

  function fillPartySelect(select) {
    if (!select) return;
    const current = select.value;
    select.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = lang === "ar" ? "اختر العدد" : "Choose party size";
    select.append(placeholder);
    for (let n = 1; n <= 10; n += 1) {
      const option = document.createElement("option");
      option.value = String(n);
      option.textContent = partyLabel(n);
      select.append(option);
    }
    if (current) select.value = current;
  }

  function updateTimeAndPartyOptions() {
    $$("select[data-time-select]").forEach(fillTimeSelect);
    $$("select[data-party-select]").forEach(fillPartySelect);
  }

  /* --------------------------------------------------------- Booking bar */
  const bookingForm = $("[data-booking-form]");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(bookingForm);
      const booking = {
        date: String(data.get("date") || ""),
        time: String(data.get("time") || ""),
        party: String(data.get("party") || ""),
      };
      sessionStorage.setItem("4you-booking", JSON.stringify(booking));
      window.location.href = "reserve.html?v=20261213k";
    });
  }

  /* ------------------------------------------------------------- Menu */
  let MENU = null;
  let menuLoading = null;
  let activeCategory = "all";
  let spySections = [];
  let spyHandler = null;

  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();

  const readDemoSettings = () => {
    try { return JSON.parse(localStorage.getItem("4you-prototype-settings-v1")) || {}; }
    catch { return {}; }
  };

  function applyDemoSettings() {
    const settings = readDemoSettings();
    const evidence = settings.reservationOptions || { payerPhone: true, transferProof: true };
    const phoneField = $('[data-evidence-field="payerPhone"]');
    const proofField = $('[data-evidence-field="transferProof"]');
    const phoneInput = $('#res-phone');
    const proofInput = $('#res-proof');
    if (phoneField) phoneField.hidden = !evidence.payerPhone;
    if (phoneInput) phoneInput.required = Boolean(evidence.payerPhone);
    if (proofField) proofField.hidden = !evidence.transferProof;
    if (proofInput) proofInput.required = Boolean(evidence.transferProof);
    const depositInstructions = $(".deposit-card [data-i18n='reserve.depositNote']");
    if (depositInstructions && !evidence.transferProof) {
      depositInstructions.textContent = lang === "ar"
        ? "حوّل قيمة التأمين على الرقم أعلاه. سيبقى الطلب معلقًا حتى تراجع الإدارة التحويل يدويًا."
        : "Transfer the deposit to the number above. The request stays pending until the team reviews the transfer manually.";
    }
    const title = settings.site?.title;
    if (title && document.body.dataset.page === "home") {
      const heading = $(".hero h1");
      if (heading) heading.textContent = title;
    }
    const background = settings.site?.background;
    if (background && document.body.dataset.page === "home") {
      const hero = $(".hero");
      if (hero) {
        hero.style.setProperty("--demo-hero-image", `url("${background.replaceAll('"', '%22')}")`);
        hero.classList.add("demo-wallpaper");
      }
    }
    if (settings.deposit) {
      const amount = $(".deposit-amount strong");
      if (amount) amount.textContent = price(settings.deposit);
    }
  }
  applyDemoSettings();

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[char];
    });

  function currentQuery() {
    return normalize($("#menu-search")?.value || "");
  }

  const CATEGORY_IMAGES = {
    soup: "assets/img/band-interior.jpg",
    salad: "assets/img/hero-dining.jpg",
    appetizer: "assets/img/accent-dessert.jpg",
    sandwich: "assets/img/story-chef.jpg",
    burger: "assets/img/story-chef.jpg",
    pasta: "assets/img/accent-dessert.jpg",
    pizza: "assets/img/accent-dessert.jpg",
    meat: "assets/img/hero-dining.jpg",
    chicken: "assets/img/story-chef.jpg",
    tea: "assets/img/coffee-cups.jpg",
    coffee: "assets/img/coffee-cups.jpg",
    juice: "assets/img/accent-dessert.jpg",
    cocktail: "assets/img/coffee-cups.jpg",
    smoothie: "assets/img/accent-dessert.jpg",
    frappe: "assets/img/coffee-cups.jpg",
    milkshake: "assets/img/coffee-cups.jpg",
    icecream: "assets/img/accent-dessert.jpg",
    dessert: "assets/img/accent-dessert.jpg",
    drinks: "assets/img/coffee-cups.jpg",
    shisha: "assets/img/band-interior.jpg",
  };

  function renderRail() {
    const rail = $("#category-rail");
    if (!rail || !MENU) return;
    rail.innerHTML = "";

    const chips = [{ slug: "all", label: t("menu.all") }].concat(
      MENU.categories.map((category) => ({
        slug: category.slug,
        label: lang === "ar" ? category.nameAr : category.nameEn,
      }))
    );

    chips.forEach((chip) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.dataset.target = chip.slug;
      button.textContent = chip.label;
      button.setAttribute("aria-pressed", String(activeCategory === chip.slug));
      rail.append(button);
    });
  }

  function setActiveChip(slug) {
    activeCategory = slug;
    $$("#category-rail .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.target === slug));
    });
  }

  function updateScrollSpy(sections) {
    spySections = sections;
    if (spyHandler) window.removeEventListener("scroll", spyHandler);
    if (!sections.length) return;

    spyHandler = () => {
      if (currentQuery()) return;
      const offset =
        ($(".site-header")?.offsetHeight || 0) + ($(".menu-toolbar")?.offsetHeight || 0) + 12;
      let current = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) current = section;
      });
      setActiveChip(current ? current.dataset.slug : "all");
    };
    window.addEventListener("scroll", spyHandler, { passive: true });
    spyHandler();
  }

  function renderMenu() {
    const root = $("#menu-root");
    if (!root || !MENU) return;

    root.innerHTML = "";
    const query = currentQuery();
    let shown = 0;
    const sections = [];

    MENU.categories.forEach((category) => {
      const items = category.items.filter((item) => {
        if (!query) return true;
        return normalize(item.nameAr).includes(query) || normalize(item.nameEn).includes(query);
      });
      if (!items.length) return;
      shown += items.length;

      const section = document.createElement("section");
      section.className = "menu-section";
      section.dataset.slug = category.slug;
      section.id = `cat-${category.slug}`;

      const demoItems = readDemoSettings().items || {};
      const rows = items
        .map(
          (item) => {
            const edit = demoItems[item.nameEn] || {};
            const itemPrice = edit.price ?? item.price;
            const image = edit.image || CATEGORY_IMAGES[category.slug] || "assets/img/hero-dining.jpg";
            return `
            <article class="menu-item menu-item--illustrated">
              <img class="menu-item-image" src="${escapeHtml(image)}" alt="" loading="lazy" width="96" height="72">
              <div class="menu-item-row">
                <h3>${escapeHtml(lang === "ar" ? item.nameAr : item.nameEn)}</h3>
                <span class="leader" aria-hidden="true"></span>
                <span class="price">${price(itemPrice)}</span>
              </div>
            </article>`;
          }
        )
        .join("");

      section.innerHTML = `
        <div class="menu-section-head">
          <span class="mark star" aria-hidden="true"></span>
          <h2>${escapeHtml(lang === "ar" ? category.nameAr : category.nameEn)}</h2>
          <span class="count">${itemCountLabel(items.length)}</span>
        </div>
        <div class="menu-grid">${rows}</div>
      `;
      root.append(section);
      sections.push(section);
    });

    if (!shown) {
      root.innerHTML = `
        <div class="menu-empty">
          <span class="star" aria-hidden="true"></span>
          <h2>${t("menu.emptyTitle")}</h2>
          <p>${t("menu.emptyBody")}</p>
        </div>`;
    }

    const count = $("#menu-count");
    if (count) count.textContent = `${shown} ${t("menu.of")} ${MENU.total}`;

    updateScrollSpy(sections);
  }

  function loadMenu() {
    if (MENU) return Promise.resolve(MENU);
    if (menuLoading) return menuLoading;
    menuLoading = fetch("../content/menu.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Menu request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        MENU = {
          ...data,
          total: data.categories.reduce((sum, category) => sum + category.items.length, 0),
        };
        const edits = readDemoSettings().items || {};
        MENU.categories.forEach((category) => category.items.forEach((item) => {
          if (edits[item.nameEn]?.price !== undefined) item.price = edits[item.nameEn].price;
        }));
        return MENU;
      });
    return menuLoading;
  }

  const menuToolbar = $(".menu-toolbar");
  if (menuToolbar) {
    const syncToolbarHeight = () => {
      document.documentElement.style.setProperty(
        "--toolbar-h",
        `${Math.round(menuToolbar.getBoundingClientRect().height)}px`
      );
    };
    syncToolbarHeight();
    window.addEventListener("resize", syncToolbarHeight);
    if ("ResizeObserver" in window) new ResizeObserver(syncToolbarHeight).observe(menuToolbar);
  }

  if ($("#menu-root")) {
    loadMenu()
      .then(() => {
        renderRail();
        renderMenu();
        updateTimeAndPartyOptions();

        const search = $("#menu-search");
        if (search) {
          let timer;
          search.addEventListener("input", () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
              if (currentQuery()) setActiveChip("all");
              renderMenu();
            }, 120);
          });
        }

        const rail = $("#category-rail");
        if (rail) {
          rail.addEventListener("click", (event) => {
            const chip = event.target.closest(".chip");
            if (!chip) return;
            if (search && search.value) {
              search.value = "";
              renderMenu();
            }
            setActiveChip(chip.dataset.target);
            if (chip.dataset.target === "all") {
              window.scrollTo({ top: 0, behavior: scrollBehavior() });
              return;
            }
            const target = document.getElementById(`cat-${chip.dataset.target}`);
            if (target) target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
          });
        }
      })
      .catch((error) => {
        const root = $("#menu-root");
        if (root) {
          root.innerHTML = `<div class="menu-empty"><h2>${
            lang === "ar" ? "تعذر تحميل القائمة" : "The menu could not load"
          }</h2><p>${escapeHtml(error.message)}</p></div>`;
        }
      });
  }

  /* ------------------------------------------------------- Reserve page */
  const reserveForm = $("#reserve-form");
  if (reserveForm) {
    const dateInput = reserveForm.querySelector('input[name="date"]');
    const timeSelect = reserveForm.querySelector('select[name="time"]');
    const partySelect = reserveForm.querySelector('select[name="party"]');
    const nameInput = reserveForm.querySelector('input[name="name"]');
    const fileInput = reserveForm.querySelector('input[type="file"]');
    const fileName = $(".file-name");

    fillTimeSelect(timeSelect);
    fillPartySelect(partySelect);

    try {
      const stored = JSON.parse(sessionStorage.getItem("4you-booking") || "null");
      if (stored) {
        if (stored.date && dateInput) dateInput.value = stored.date;
        if (stored.time && timeSelect) timeSelect.value = stored.time;
        if (stored.party && partySelect) partySelect.value = stored.party;
      }
    } catch (error) {
      /* ignore malformed storage */
    }

    const result = $("#reserve-result");
    const layout = $(".reserve-layout");
    const resultFields = {
      date: $("#result-date"),
      time: $("#result-time"),
      party: $("#result-party"),
      name: $("#result-name"),
    };

    const fillResult = () => {
      if (!resultFields.date) return;
      resultFields.date.textContent = dateInput?.value ? dateLabel(dateInput.value) : "—";
      resultFields.time.textContent = timeSelect?.value ? timeLabel(timeSelect.value) : "—";
      resultFields.party.textContent = partySelect?.value ? partyLabel(partySelect.value) : "—";
      resultFields.name.textContent = nameInput?.value || "—";
    };

    refreshResult = () => {
      if (result && !result.hidden) fillResult();
    };

    const summaryFields = {
      date: $("#summary-date"),
      time: $("#summary-time"),
      party: $("#summary-party"),
      name: $("#summary-name"),
    };

    refreshSummary = () => {
      if (!summaryFields.date) return;
      const hasCore = Boolean(dateInput?.value && timeSelect?.value && partySelect?.value);
      const hasName = Boolean(nameInput?.value);
      const empty = $("#summary-empty");
      const rows = $("#summary-rows");
      if (empty) empty.hidden = hasCore || hasName;
      if (rows) rows.hidden = !(hasCore || hasName);

      summaryFields.date.textContent = dateInput?.value ? dateLabel(dateInput.value) : "—";
      summaryFields.time.textContent = timeSelect?.value ? timeLabel(timeSelect.value) : "—";
      summaryFields.party.textContent = partySelect?.value ? partyLabel(partySelect.value) : "—";
      summaryFields.name.textContent = nameInput?.value || "—";
    };

    refreshSummary();

    reserveForm.addEventListener("input", refreshSummary);
    reserveForm.addEventListener("change", refreshSummary);

    if (fileInput && fileName) {
      fileInput.addEventListener("change", () => {
        fileName.textContent = fileInput.files?.length ? fileInput.files[0].name : t("reserve.noFile");
      });
    }

    reserveForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!reserveForm.reportValidity()) return;
      if (!result) return;

      const settings = readDemoSettings();
      const evidence = settings.reservationOptions || { payerPhone: true, transferProof: true };
      let requests = [];
      try { requests = JSON.parse(localStorage.getItem("4you-demo-reservations-v1") || "[]"); }
      catch { requests = []; }
      const proof = fileInput?.files?.[0];
      const saveRequest = (proofData = "") => {
        const request = {
          id: `R-${Date.now().toString(36).toUpperCase()}`,
          createdAt: new Date().toISOString(),
          status: "pending_verification",
          date: dateInput?.value || "",
          time: timeSelect?.value || "",
          party: partySelect?.value || "",
          name: nameInput?.value.trim() || "",
          notes: reserveForm.elements.notes?.value.trim() || "",
          payerPhone: evidence.payerPhone ? (reserveForm.elements.payer_phone?.value || "") : "",
          proof: evidence.transferProof ? proofData : "",
          evidenceEnabled: evidence,
          deposit: settings.deposit || "",
        };
        requests.unshift(request);
        try {
          localStorage.setItem("4you-demo-reservations-v1", JSON.stringify(requests));
          fillResult();
          const resultBody = $('#reserve-result [data-i18n="reserve.resultBody"]');
          if (resultBody) resultBody.textContent = lang === "ar"
            ? "تم حفظ طلبك في نموذج العرض المحلي بحالة انتظار المراجعة. لا يُعد الحجز مؤكدًا حتى تراجعه الإدارة يدويًا."
            : "Your request is saved in this local demo and is awaiting review. It is not confirmed until a manager reviews it manually.";
          const resultNote = $("#reserve-result .result-note");
          if (resultNote) resultNote.textContent = lang === "ar"
            ? "حُفظ هذا الطلب في المتصفح الحالي فقط، ولن يظهر على أجهزة أخرى."
            : "This request is stored only in this browser and will not appear on other devices.";
          if (layout) layout.hidden = true;
          result.hidden = false;
          const panel = result.querySelector(".result-panel");
          if (panel) panel.focus({ preventScroll: true });
          (panel || result).scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        } catch {
          const formNote = $(".form-note");
          if (formNote) formNote.textContent = lang === "ar"
            ? "تعذر حفظ الطلب في مساحة هذا المتصفح. جرّب صورة أصغر أو أعد المحاولة."
            : "This browser could not store the request. Try a smaller image or submit again.";
        }
      };

      if (proof && evidence.transferProof) {
        if (proof.size > 500 * 1024) {
          const formNote = $(".form-note");
          if (formNote) formNote.textContent = lang === "ar" ? "حجم الصورة يجب أن يكون أقل من 500KB في هذا النموذج المحلي." : "The image must be smaller than 500KB in this local demo.";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => saveRequest(String(reader.result));
        reader.onerror = () => { const formNote = $(".form-note"); if (formNote) formNote.textContent = lang === "ar" ? "تعذر قراءة الصورة. اخترها مرة أخرى." : "Could not read the image. Please choose it again."; };
        reader.readAsDataURL(proof);
      } else {
        saveRequest();
      }
    });

    const again = $("#new-request");
    if (again && result) {
      again.addEventListener("click", () => {
        result.hidden = true;
        if (layout) layout.hidden = false;
        reserveForm.reset();
        sessionStorage.removeItem("4you-booking");
        if (fileName) fileName.textContent = t("reserve.noFile");
        refreshSummary();
        reserveForm.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        dateInput?.focus({ preventScroll: true });
      });
    }
  }

  /* ------------------------------------------------------------- Switch */
  function setLang(next) {
    lang = next === "en" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    applyStaticTranslations();
    applyDemoSettings();
    updateTimeAndPartyOptions();
    if (MENU) {
      renderRail();
      renderMenu();
    }
    refreshSummary();
    refreshResult();
    closeNav();
  }

  const langToggle = $("[data-lang-toggle]");
  if (langToggle) {
    langToggle.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));
  }

  /* --------------------------------------------------------------- Init */
  applyStaticTranslations();
  applyDemoSettings();
  updateTimeAndPartyOptions();
})();
