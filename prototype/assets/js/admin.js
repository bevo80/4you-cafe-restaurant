(() => {
  const KEY = "4you-prototype-settings-v1";
  const MAX_IMAGE_BYTES = 400 * 1024;
  const $ = (selector, root = document) => root.querySelector(selector);
  const list = $("#item-editor-list");
  const search = $("#item-search");
  const state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && typeof saved === "object" && !Array.isArray(saved)) return saved;
    } catch { /* use a fresh local demo state */ }
    return { items: {}, site: {}, deposit: "" };
  })();
  if (!state.items || typeof state.items !== "object" || Array.isArray(state.items)) state.items = {};
  if (!state.site || typeof state.site !== "object" || Array.isArray(state.site)) state.site = {};
  let allItems = [];
  let visibleCount = 40;
  let pendingBackground = state.site?.background || "";
  let isEnglish = false;
  const CATEGORY_IMAGES = { soup: "assets/img/band-interior.jpg", salad: "assets/img/hero-dining.jpg", appetizer: "assets/img/accent-dessert.jpg", sandwich: "assets/img/story-chef.jpg", burger: "assets/img/story-chef.jpg", pasta: "assets/img/accent-dessert.jpg", pizza: "assets/img/accent-dessert.jpg", meat: "assets/img/hero-dining.jpg", chicken: "assets/img/story-chef.jpg", tea: "assets/img/coffee-cups.jpg", coffee: "assets/img/coffee-cups.jpg", juice: "assets/img/accent-dessert.jpg", cocktail: "assets/img/coffee-cups.jpg", smoothie: "assets/img/accent-dessert.jpg", frappe: "assets/img/coffee-cups.jpg", milkshake: "assets/img/coffee-cups.jpg", icecream: "assets/img/accent-dessert.jpg", dessert: "assets/img/accent-dessert.jpg", drinks: "assets/img/coffee-cups.jpg", shisha: "assets/img/band-interior.jpg" };

  const escapeText = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function updateStats() {
    $("#item-total").textContent = allItems.length;
    $("#edit-total").textContent = Object.keys(state.items || {}).length + (state.site?.title || state.site?.background ? 1 : 0) + (state.deposit ? 1 : 0);
  }
  function readRequests() {
    try { const requests = JSON.parse(localStorage.getItem("4you-demo-reservations-v1") || "[]"); return Array.isArray(requests) ? requests.filter((request) => request && typeof request === "object") : []; }
    catch { return []; }
  }
  function renderReservations() {
    const requests = readRequests();
    const target = $("#reservation-list");
    $("#reservation-count").textContent = `${requests.length} طلب`;
    if (!requests.length) { target.innerHTML = `<p class="editor-empty">لا توجد طلبات حجز بعد.</p>`; return; }
    target.innerHTML = requests.map((request) => {
      const stateLabel = request.status === "confirmed" ? "مؤكد يدويًا" : request.status === "rejected" ? "مرفوض" : "بانتظار مراجعة الإدارة";
      const image = request.proof ? `<a class="proof-link" href="${request.proof}" target="_blank" rel="noopener"><img src="${request.proof}" alt="صورة إثبات التحويل للطلب ${escapeText(request.id)}" loading="lazy"><span>عرض صورة التحويل</span></a>` : "";
      const payer = request.payerPhone ? `<p><span>هاتف الدافع</span><b dir="ltr">${escapeText(request.payerPhone)}</b></p>` : "";
      const actions = request.status === "pending_verification" ? `<div class="request-actions"><button class="btn btn--gold" type="button" data-request-status="confirmed" data-request-id="${escapeText(request.id)}">تأكيد يدوي</button><button class="btn btn--outline" type="button" data-request-status="rejected" data-request-id="${escapeText(request.id)}">رفض الطلب</button></div>` : "";
      const deposit = request.deposit ? `<p><span>التأمين وقت الطلب</span><b>${escapeText(request.deposit)} EGP</b></p>` : "";
      const reviewed = request.reviewedAt ? `<p class="request-review-meta">تمت المراجعة يدويًا بواسطة ${escapeText(request.reviewedBy || "الإدارة")} · ${escapeText(new Date(request.reviewedAt).toLocaleString("ar-EG"))}</p>` : "";
      return `<article class="request-card"><div class="request-head"><div><span class="request-id">${escapeText(request.id)}</span><h3>${escapeText(request.name)}</h3></div><span class="request-status request-status--${escapeText(request.status)}">${stateLabel}</span></div><div class="request-facts"><p><span>التاريخ</span><b>${escapeText(request.date)}</b></p><p><span>الوقت</span><b>${escapeText(request.time)}</b></p><p><span>عدد الضيوف</span><b>${escapeText(request.party)}</b></p>${deposit}${payer}</div>${request.notes ? `<p class="request-notes">${escapeText(request.notes)}</p>` : ""}${image}${actions}${reviewed}</article>`;
    }).join("");
  }
  function persist(message = "تم الحفظ في هذا المتصفح.") {
    try { localStorage.setItem(KEY, JSON.stringify(state)); $("#save-status").textContent = message; updateStats(); return true; }
    catch { $("#save-status").textContent = "مساحة المتصفح ممتلئة. استخدم صورة أصغر أو رابط صورة."; return false; }
  }
  function render() {
    const q = (search.value || "").trim().toLowerCase();
    const hits = allItems.filter(({ item, category }) => `${item.nameEn} ${item.nameAr} ${category.nameEn} ${category.nameAr}`.toLowerCase().includes(q));
    list.innerHTML = hits.slice(0, visibleCount).map(({ item, category }) => {
      const key = item.nameEn;
      const edit = state.items[key] || {};
      const img = edit.image || CATEGORY_IMAGES[category.slug] || "assets/img/hero-dining.jpg";
      return `<article class="editor-item" data-key="${encodeURIComponent(key)}"><img class="editor-thumb" src="${escapeText(img)}" alt="" loading="lazy"><div class="editor-name"><strong>${escapeText(isEnglish ? item.nameEn : item.nameAr)}</strong><small>${escapeText(isEnglish ? category.nameEn : category.nameAr)} · ${edit.image ? "صورة مخصصة" : "صورة قسم مؤقتة"}</small></div><label class="editor-price"><span class="sr-only">السعر بالجنيه المصري</span><input data-price-input type="number" min="0" step="0.01" value="${Number(edit.price ?? item.price)}" inputmode="decimal"><span>EGP</span></label><label class="image-upload">${edit.image ? "تغيير الصورة" : "إضافة صورة للصنف"}<input type="file" data-image-input accept="image/*" aria-label="إضافة صورة لـ ${escapeText(item.nameAr)}"></label></article>`;
    }).join("") || `<div class="editor-empty">لا توجد أصناف مطابقة للبحث.</div>`;
    $("#load-more").hidden = hits.length <= visibleCount;
    $("#load-more").textContent = isEnglish ? "Show more items" : "عرض المزيد من الأصناف";
    updateStats();
  }
  function previewBackground() {
    const preview = $("#background-preview");
    const src = pendingBackground || $("#home-background").value;
    preview.classList.toggle("has-image", Boolean(src));
    preview.style.backgroundImage = src ? `linear-gradient(0deg,rgba(0,0,0,.35),rgba(0,0,0,.08)),url("${src.replaceAll('"', "%22")}")` : "";
  }
  list.addEventListener("change", (event) => {
    const row = event.target.closest(".editor-item"); if (!row) return;
    const key = decodeURIComponent(row.dataset.key);
    const edit = state.items[key] || (state.items[key] = {});
    if (event.target.matches("[data-price-input]")) {
      const value = Number(event.target.value); if (!Number.isFinite(value) || value < 0) return;
      edit.price = value; persist();
    }
    if (event.target.matches("[data-image-input]")) {
      const file = event.target.files?.[0]; if (!file) return;
      if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_BYTES) { $("#save-status").textContent = "اختر صورة صالحة أصغر من 400KB."; event.target.value = ""; return; }
      const reader = new FileReader(); reader.onload = () => { edit.image = String(reader.result); if (persist()) render(); }; reader.readAsDataURL(file);
    }
  });
  search.addEventListener("input", () => { visibleCount = 40; render(); });
  $("#load-more").addEventListener("click", () => { visibleCount += 40; render(); });
  $("#home-title").value = state.site?.title || "";
  $("#home-background").value = state.site?.background?.startsWith("http") ? state.site.background : "";
  $("#deposit-amount").value = state.deposit || "";
  const options = state.reservationOptions || { payerPhone: true, transferProof: true };
  $("#collect-payer-phone").checked = Boolean(options.payerPhone);
  $("#require-transfer-proof").checked = Boolean(options.transferProof);
  previewBackground();
  $("#background-file").addEventListener("change", (event) => {
    const file = event.target.files?.[0]; if (!file) return;
    if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_BYTES) { $("#save-status").textContent = "اختر صورة صالحة أصغر من 400KB."; return; }
    const reader = new FileReader(); reader.onload = () => { pendingBackground = String(reader.result); previewBackground(); }; reader.readAsDataURL(file);
  });
  $("#home-background").addEventListener("input", () => { pendingBackground = ""; previewBackground(); });
  $("#save-site").addEventListener("click", () => { state.site = { title: $("#home-title").value.trim(), background: pendingBackground || $("#home-background").value.trim() }; persist(); });
  $("#clear-background").addEventListener("click", () => { pendingBackground = ""; $("#home-background").value = ""; $("#background-file").value = ""; state.site.background = ""; previewBackground(); persist("تمت إزالة الخلفية."); });
  $("#save-reservation-settings").addEventListener("click", () => {
    const amount = $("#deposit-amount").value;
    if (amount && (!Number.isFinite(Number(amount)) || Number(amount) < 0)) { $("#save-status").textContent = "أدخل مبلغًا صحيحًا."; return; }
    state.deposit = amount;
    state.reservationOptions = { payerPhone: $("#collect-payer-phone").checked, transferProof: $("#require-transfer-proof").checked };
    persist("تم حفظ إعدادات الحجز في هذا المتصفح.");
  });
  $("#reservation-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-request-status]"); if (!button) return;
    const requests = readRequests();
    const request = requests.find((entry) => entry.id === button.dataset.requestId);
    if (!request || request.status !== "pending_verification") return;
    request.status = button.dataset.requestStatus;
    request.reviewedAt = new Date().toISOString();
    request.reviewedBy = "مدير النموذج المحلي";
    try { localStorage.setItem("4you-demo-reservations-v1", JSON.stringify(requests)); renderReservations(); }
    catch { $("#save-status").textContent = "تعذر حفظ حالة الطلب في المتصفح."; }
  });
  renderReservations();
  $("#reset-demo").addEventListener("click", () => { if (confirm("سيتم حذف إعدادات النموذج وطلبات الحجز التجريبية من هذا المتصفح. متابعة؟")) { localStorage.removeItem(KEY); localStorage.removeItem("4you-demo-reservations-v1"); location.reload(); } });
  $("[data-lang-toggle]").addEventListener("click", (event) => { isEnglish = !isEnglish; document.documentElement.lang = isEnglish ? "en" : "ar"; document.documentElement.dir = isEnglish ? "ltr" : "rtl"; event.currentTarget.textContent = isEnglish ? "ع" : "EN"; render(); });
  fetch("../content/menu.json").then((response) => { if (!response.ok) throw new Error(`menu load failed (${response.status})`); return response.json(); }).then((data) => { if (!Array.isArray(data.categories)) throw new Error("menu data is missing categories"); allItems = data.categories.flatMap((category) => category.items.map((item) => ({ item, category }))); render(); }).catch((error) => { list.innerHTML = `<p class="editor-empty">تعذر تحميل بيانات القائمة. شغّل الخادم من جذر المشروع. <small dir="ltr">${escapeText(error.message)}</small></p>`; $("#load-more").hidden = true; });
})();
