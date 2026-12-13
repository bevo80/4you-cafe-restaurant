"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoSettings } from "@/context/DemoSettingsContext";
import { ReservationInbox } from "@/components/ReservationInbox";
import { I18N, type I18nKey } from "@/lib/i18n";
import type { MenuCategory, MenuItem, SiteSettings } from "@/types/domain";

type AdminState = "setup" | "signed-out" | "denied" | "error" | "ready";
type AdminClientProps = {
  state: AdminState;
  email?: string;
  message?: string;
};
type CmsCategory = MenuCategory & { id: string };
type CmsItem = MenuItem & { id: string; categoryId: string };
type CategoryDraft = {
  slug: string;
  name_ar: string;
  name_en: string;
  image_url: string;
  sort_order: string;
  is_published: boolean;
};
type ItemDraft = {
  category_id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price: string;
  image_url: string;
  sort_order: string;
  is_available: boolean;
  is_published: boolean;
};

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MEDIA_FIELDS = [
  ["home.hero.background", "Home hero background"],
  ["home.hero.image", "Home hero foreground image"],
  ["home.story.background", "Home story section background"],
  ["home.story.image", "Home story dish image"],
  ["home.reserve.background", "Home reservation section background"],
  ["home.visit.background", "Home visit card background"],
  ["home.bottom.background", "Home lower-page photo divider"],
  ...Array.from({ length: 6 }, (_, index) => [
    `signature.sig.${index + 1}.name`,
    `Signature dish ${index + 1} image`,
  ]),
  ["menu.hero.background", "Menu hero background"],
  ["menu.background", "Menu content background"],
  ["reserve.hero.background", "Reservation hero background"],
  ["reserve.hero.image", "Reservation hero foreground image"],
  ["reserve.form.background", "Reservation form background"],
  ["footer.background", "Footer background"],
] as const;
const COPY_KEYS = Object.keys(I18N.ar) as I18nKey[];
const COPY_GROUPS = Array.from(new Set(COPY_KEYS.map((key) => key.split(".")[0])));

async function apiRequest(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Request failed.");
  return result;
}

const EMPTY_CATEGORY: CategoryDraft = {
  slug: "",
  name_ar: "",
  name_en: "",
  image_url: "",
  sort_order: "0",
  is_published: true,
};
const EMPTY_ITEM: ItemDraft = {
  category_id: "",
  name_ar: "",
  name_en: "",
  description_ar: "",
  description_en: "",
  price: "",
  image_url: "",
  sort_order: "0",
  is_available: true,
  is_published: true,
};

function categoryDraft(category: CmsCategory): CategoryDraft {
  return {
    slug: category.slug,
    name_ar: category.nameAr,
    name_en: category.nameEn,
    image_url: category.imageUrl || "",
    sort_order: String(category.sortOrder ?? 0),
    is_published: category.published !== false,
  };
}

function itemDraft(item: CmsItem, categoryId: string): ItemDraft {
  return {
    category_id: categoryId,
    name_ar: item.nameAr,
    name_en: item.nameEn,
    description_ar: item.descriptionAr || "",
    description_en: item.descriptionEn || "",
    price: String(item.price),
    image_url: item.imageUrl || "",
    sort_order: String(item.sortOrder ?? 0),
    is_available: item.available !== false,
    is_published: item.published !== false,
  };
}

export function AdminClient({ state, email, message }: AdminClientProps) {
  const router = useRouter();
  const { lang } = useLanguage();
  const { settings, menuCategories, cmsEnabled, cmsReady, cmsError, refreshSettings, saveSettings } = useDemoSettings();
  const [activeTab, setActiveTab] = useState<"menu" | "reservations" | "copy" | "media" | "settings">("menu");
  const [search, setSearch] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [categoryForm, setCategoryForm] = useState<CategoryDraft>(EMPTY_CATEGORY);
  const [itemForm, setItemForm] = useState<ItemDraft>(EMPTY_ITEM);
  const [translations, setTranslations] = useState<SiteSettings["translations"]>(
    settings.translations || { ar: {}, en: {} }
  );
  const [media, setMedia] = useState<Record<string, string>>(settings.media || {});
  const [deposit, setDeposit] = useState(settings.deposit);
  const [receivingNumber, setReceivingNumber] = useState(settings.receivingNumber || "");
  const [payerPhone, setPayerPhone] = useState(settings.reservationOptions?.payerPhone ?? true);
  const [transferProof, setTransferProof] = useState(
    settings.reservationOptions?.transferProof ?? true
  );
  const [bookingEnabled, setBookingEnabled] = useState(
    settings.reservationOptions?.bookingEnabled ?? false
  );
  const [availableTimesText, setAvailableTimesText] = useState(
    (settings.reservationOptions?.availableTimes ?? []).join("\n")
  );
  const [maxPartySize, setMaxPartySize] = useState(
    settings.reservationOptions?.maxPartySize
      ? String(settings.reservationOptions.maxPartySize)
      : ""
  );
  const [acceptedTransferMethodsText, setAcceptedTransferMethodsText] = useState(
    (settings.acceptedTransferMethods ?? []).join("\n")
  );
  const [addressAr, setAddressAr] = useState(settings.business?.addressAr || "");
  const [addressEn, setAddressEn] = useState(settings.business?.addressEn || "");
  const [mapUrl, setMapUrl] = useState(settings.business?.mapUrl || "https://maps.app.goo.gl/ijFMa8hNWvkvBodW9");

  useEffect(() => {
    setTranslations(settings.translations || { ar: {}, en: {} });
    setMedia(settings.media || {});
    setDeposit(settings.deposit);
    setReceivingNumber(settings.receivingNumber || "");
    setPayerPhone(settings.reservationOptions?.payerPhone ?? true);
    setTransferProof(settings.reservationOptions?.transferProof ?? true);
    setBookingEnabled(settings.reservationOptions?.bookingEnabled ?? false);
    setAvailableTimesText((settings.reservationOptions?.availableTimes ?? []).join("\n"));
    setMaxPartySize(
      settings.reservationOptions?.maxPartySize
        ? String(settings.reservationOptions.maxPartySize)
        : ""
    );
    setAcceptedTransferMethodsText((settings.acceptedTransferMethods ?? []).join("\n"));
    setAddressAr(settings.business?.addressAr || "");
    setAddressEn(settings.business?.addressEn || "");
    setMapUrl(settings.business?.mapUrl || "https://maps.app.goo.gl/ijFMa8hNWvkvBodW9");
  }, [settings]);

  const categories = menuCategories as CmsCategory[];
  const items = useMemo<CmsItem[]>(
    () =>
      categories.flatMap((category) =>
        category.items
          .filter((item): item is MenuItem & { id: string } => Boolean(item.id))
          .map((item) => ({ ...item, categoryId: category.id }))
      ),
    [categories]
  );
  const filteredItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return items;
    return items.filter((item) =>
      `${item.nameAr} ${item.nameEn} ${item.descriptionAr || ""} ${item.descriptionEn || ""}`
        .toLocaleLowerCase()
        .includes(query)
    );
  }, [items, search]);

  const text = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const reportError = (error: unknown) => {
    const details = error instanceof Error ? error.message : String(error);
    setSaveStatus(text(`تعذر الحفظ: ${details}`, `Save failed: ${details}`));
  };

  const handleSignIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setSaveStatus("");
    try {
      await apiRequest("/api/admin/session", "POST", {
        email: loginEmail.trim(),
        password: loginPassword,
      });
      await refreshSettings();
      router.refresh();
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await apiRequest("/api/admin/session", "DELETE");
      await refreshSettings();
      router.refresh();
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const uploadImage = async (file: File) => {
    const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!supportedTypes.includes(file.type) || file.size > MAX_IMAGE_BYTES) {
      throw new Error(text(
        "اختر JPG أو PNG أو WebP أو AVIF بحجم أقل من 10MB.",
        "Choose a JPG, PNG, WebP, or AVIF image under 10MB."
      ));
    }

    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1920 / bitmap.width, 1920 / bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      bitmap.close();
      throw new Error("Could not prepare image for upload.");
    }
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const optimizedBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.82)
    );
    if (!optimizedBlob || optimizedBlob.size > 4 * 1024 * 1024) {
      throw new Error("Optimized image exceeds the 4 MB upload limit.");
    }

    const path = `${crypto.randomUUID()}.webp`;
    const formData = new FormData();
    formData.set("file", optimizedBlob, path);
    const response = await fetch("/api/admin/media", { method: "POST", body: formData });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Could not upload the site image.");
    if (typeof result.url !== "string") throw new Error("Image upload response is invalid.");
    return result.url;
  };

  const saveCategory = async (draft: CategoryDraft, id?: string) => {
    const sortOrder = Number(draft.sort_order);
    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      setSaveStatus(text("أدخل ترتيبًا صحيحًا.", "Enter a valid display order."));
      return;
    }
    setBusy(true);
    try {
      const values = {
          ...(id ? { id } : {}),
          slug: draft.slug.trim(),
          name_ar: draft.name_ar.trim(),
          name_en: draft.name_en.trim(),
          image_url: draft.image_url.trim(),
          sort_order: sortOrder,
          is_published: draft.is_published,
        };
      await apiRequest("/api/admin/categories", "POST", values);
      await refreshSettings();
      setSaveStatus(text("تم حفظ القسم.", "Category saved."));
      if (!id) setCategoryForm(EMPTY_CATEGORY);
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const saveItem = async (draft: ItemDraft, id?: string) => {
    const parsedPrice = Number(draft.price);
    const sortOrder = Number(draft.sort_order);
    if (!draft.category_id || !draft.name_ar.trim() || !draft.name_en.trim()) {
      setSaveStatus(text("أكمل اسم الصنف بالعربية والإنجليزية والقسم.", "Enter both names and choose a category."));
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setSaveStatus(text("أدخل سعرًا صحيحًا.", "Enter a valid price."));
      return;
    }
    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      setSaveStatus(text("أدخل ترتيبًا صحيحًا.", "Enter a valid display order."));
      return;
    }
    setBusy(true);
    try {
      await apiRequest("/api/admin/items", "POST", {
        ...(id ? { id } : {}),
        category_id: draft.category_id,
        name_ar: draft.name_ar.trim(),
        name_en: draft.name_en.trim(),
        description_ar: draft.description_ar.trim(),
        description_en: draft.description_en.trim(),
        price: parsedPrice,
        image_url: draft.image_url.trim(),
        sort_order: sortOrder,
        is_available: draft.is_available,
        is_published: draft.is_published,
      });
      await refreshSettings();
      setSaveStatus(text("تم حفظ الصنف.", "Dish saved."));
      if (!id) setItemForm({ ...EMPTY_ITEM, category_id: draft.category_id });
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const saveCopy = async () => {
    setBusy(true);
    try {
      const ok = await saveSettings({ ...settings, translations });
      if (!ok) throw new Error(cmsError || "Database rejected the update.");
      setSaveStatus(text("تم حفظ نصوص الموقع.", "Site copy saved."));
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const saveMedia = async () => {
    setBusy(true);
    try {
      const ok = await saveSettings({ ...settings, media });
      if (!ok) throw new Error(cmsError || "Database rejected the update.");
      setSaveStatus(text("تم حفظ الصور والخلفيات.", "Images and backgrounds saved."));
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  const saveBusinessSettings = async (event: React.FormEvent) => {
    event.preventDefault();
    if (deposit && (!Number.isFinite(Number(deposit)) || Number(deposit) < 0)) {
      setSaveStatus(text("أدخل مبلغ تأمين صحيحًا.", "Enter a valid deposit amount."));
      return;
    }
    const parsedMaxPartySize =
      maxPartySize.trim() === "" ? null : Number(maxPartySize);
    if (
      parsedMaxPartySize !== null &&
      (!Number.isInteger(parsedMaxPartySize) || parsedMaxPartySize < 1 || parsedMaxPartySize > 100)
    ) {
      setSaveStatus(text("أدخل حدًا صحيحًا لعدد الضيوف.", "Enter a valid maximum party size."));
      return;
    }

    const availableTimes = Array.from(
      new Set(availableTimesText.split(/\r?\n/).map((value) => value.trim()).filter(Boolean))
    );
    const acceptedTransferMethods = Array.from(
      new Set(acceptedTransferMethodsText.split(/\r?\n/).map((value) => value.trim()).filter(Boolean))
    );
    setBusy(true);
    try {
      const ok = await saveSettings({
        ...settings,
        deposit,
        receivingNumber: receivingNumber.trim(),
        acceptedTransferMethods,
        reservationOptions: {
          payerPhone,
          transferProof,
          bookingEnabled,
          availableTimes,
          maxPartySize: parsedMaxPartySize,
        },
        business: { addressAr: addressAr.trim(), addressEn: addressEn.trim(), mapUrl: mapUrl.trim() },
      });
      if (!ok) throw new Error(cmsError || "Database rejected the update.");
      setSaveStatus(text("تم حفظ إعدادات النشاط والحجز.", "Business and reservation settings saved."));
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  };

  if (state === "setup") {
    return <AdminNotice title={text("يلزم إعداد قاعدة البيانات", "Database setup required")}>
      <p>{text("أعد إعداد Neon وبيانات المالك في بيئة الخادم باتباع دليل الإعداد. لا تُجمع طلبات حقيقية قبل إعداد قاعدة البيانات وإعدادات الحجز.", "Configure Neon and owner credentials on the server by following the setup guide. Do not collect real requests until the database and reservation settings are ready.")}</p>
      <p className="mt-3 text-xs">Setup instructions: <code>docs/admin/NEON_SETUP.md</code>.</p>
    </AdminNotice>;
  }

  if (state === "error" || state === "denied") {
    return <AdminNotice title={state === "denied" ? text("لا تملك صلاحية الإدارة", "Owner access required") : text("تعذر التحقق من الحساب", "Could not verify account")}>
      <p>{message || text("تحقق من إعداد Neon وبيانات دخول المالك.", "Check Neon setup and the owner credentials.")}</p>
      {state === "denied" && <button className="btn-4you btn-4you--outline mt-4" onClick={handleSignOut} disabled={busy}>{text("تسجيل الخروج", "Sign out")}</button>}
    </AdminNotice>;
  }

  if (state === "signed-out") {
    return (
      <section className="container-4you py-12 md:py-20">
        <form onSubmit={handleSignIn} className="mx-auto flex max-w-md flex-col gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl md:p-8">
          <div>
            <p className="eyebrow">{text("منطقة خاصة", "Private area")}</p>
            <h1 className="display-font mt-2 text-3xl font-semibold">{text("دخول المالك", "Owner sign in")}</h1>
          </div>
          <label className="flex flex-col gap-2 text-sm">
            <span>{text("البريد الإلكتروني", "Email address")}</span>
            <input required type="email" autoComplete="username" value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} className="field-control" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span>{text("كلمة المرور", "Password")}</span>
            <input required type="password" autoComplete="current-password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} className="field-control" />
          </label>
          {saveStatus && <p role="alert" className="text-sm text-[var(--color-danger)]">{saveStatus}</p>}
          <button className="btn-4you btn-4you--gold w-full" disabled={busy}>{busy ? text("جارٍ التحقق…", "Signing in…") : text("تسجيل الدخول", "Sign in")}</button>
          <p className="text-xs text-[var(--color-text-secondary)]">{text("لا يوجد تسجيل عام. تُتحقق بيانات المالك المحفوظة في بيئة الخادم.", "There is no public registration. Owner credentials are verified against server-only configuration.")}</p>
        </form>
      </section>
    );
  }

  if (state === "ready" && !cmsReady) {
    return <AdminNotice title={text("جارٍ تحميل المحتوى", "Loading CMS content")}>{text("يرجى الانتظار...", "Please wait...")}</AdminNotice>;
  }
  if (state === "ready" && !cmsEnabled) {
    return <AdminNotice title={text("إعداد الاتصال مطلوب", "CMS connection unavailable")}>{text("تحقق من DATABASE_URL وإعداد Neon في بيئة التطبيق.", "Check DATABASE_URL and Neon configuration in the app environment.")}</AdminNotice>;
  }
  if (cmsEnabled && cmsError) {
    return <AdminNotice title={text("تعذر تحميل المحتوى", "Could not load CMS content")}>
      <p>{cmsError}</p>
      <button type="button" className="btn-4you btn-4you--outline mt-4" onClick={() => void refreshSettings()}>{text("إعادة المحاولة", "Retry")}</button>
    </AdminNotice>;
  }

  const tabs = [
    ["menu", text("الأقسام والأصناف", "Categories & dishes")],
    ["reservations", text("طلبات الحجز", "Reservations")],
    ["copy", text("نصوص الموقع", "Site copy")],
    ["media", text("الصور والخلفيات", "Photos & backgrounds")],
    ["settings", text("إعدادات الحجز", "Reservation settings")],
  ] as const;

  return (
    <section className="py-8 md:py-12">
      <div className="container-4you flex flex-col gap-6">
        <header className="photo-backdrop rounded-2xl border border-[var(--color-dark-border)] p-6 text-[var(--color-dark-text-primary)] md:p-8" data-theme="dark">
          <img src="/img/band-interior.jpg" alt="" aria-hidden="true" className="photo-backdrop__img opacity-35" />
          <div className="photo-backdrop__scrim" aria-hidden="true" />
          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{text("إدارة خاصة", "Private owner CMS")}</p>
              <h1 className="display-font mt-2 text-3xl font-semibold md:text-4xl">{text("إدارة محتوى 4YOU", "Manage 4YOU content")}</h1>
              <p className="mt-2 text-sm text-[var(--color-dark-text-secondary)]">{email}</p>
            </div>
            <button type="button" onClick={handleSignOut} disabled={busy} className="btn-4you btn-4you--outline">{text("تسجيل الخروج", "Sign out")}</button>
          </div>
        </header>

        <div className="rounded-xl border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-4 text-sm">
          <strong>{text("وضع الإدارة الآمن", "Secure CMS mode")}</strong>
          <p className="mt-1">{text("تُحفظ التعديلات في Neon. تبقى الطلبات معلقة حتى مراجعة التحويل والتأكيد اليدوي؛ لا تُفعّل الحجز قبل إدخال القواعد الفعلية.", "Content edits save to Neon. Requests remain pending until manual transfer review and confirmation; do not enable bookings until the real rules are entered.")}</p>
        </div>

        {(saveStatus || cmsError) && <p role="status" aria-live="polite" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm">{saveStatus || cmsError}</p>}

        <nav className="flex gap-2 overflow-x-auto pb-2" aria-label={text("أقسام الإدارة", "Admin sections")}>
          {tabs.map(([id, label]) => (
            <button key={id} type="button" onClick={() => setActiveTab(id)} aria-pressed={activeTab === id} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${activeTab === id ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-on-accent)]" : "border-[var(--color-border)] bg-[var(--color-surface)]"}`}>
              {label}
            </button>
          ))}
        </nav>

        {activeTab === "menu" && (
          <div className="flex flex-col gap-6">
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <h2 className="display-font text-2xl font-semibold">{text("إضافة قسم", "Add a category")}</h2>
              <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void saveCategory(categoryForm); }}>
                <input required aria-label="Slug" placeholder="slug-in-english" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={categoryForm.slug} onChange={(event) => setCategoryForm({ ...categoryForm, slug: event.target.value })} className="field-control" dir="ltr" />
                <input required aria-label="Arabic category name" placeholder="اسم القسم بالعربية" value={categoryForm.name_ar} onChange={(event) => setCategoryForm({ ...categoryForm, name_ar: event.target.value })} className="field-control" />
                <input required aria-label="English category name" placeholder="Category name in English" value={categoryForm.name_en} onChange={(event) => setCategoryForm({ ...categoryForm, name_en: event.target.value })} className="field-control" dir="ltr" />
                <input required aria-label="Category display order" type="number" min="0" step="1" value={categoryForm.sort_order} onChange={(event) => setCategoryForm({ ...categoryForm, sort_order: event.target.value })} className="field-control" />
                <div className="flex flex-wrap gap-3">
                  <button disabled={busy} className="btn-4you btn-4you--gold">{text("إضافة القسم", "Add category")}</button>
                  <label className="btn-4you btn-4you--outline cursor-pointer">{text("رفع صورة القسم", "Upload category image")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { const image_url = await uploadImage(file); setCategoryForm({ ...categoryForm, image_url }); } catch (error) { reportError(error); } }} /></label>
                </div>
              </form>
              {categoryForm.image_url && <img src={categoryForm.image_url} alt="" className="mt-3 h-24 w-40 rounded-xl object-cover" />}
            </section>

            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <h2 className="display-font text-2xl font-semibold">{text("الأقسام", "Categories")} <span className="text-base text-[var(--color-text-secondary)]">({categories.length})</span></h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {categories.map((category) => <CategoryEditor key={category.id} category={category} busy={busy} uploadImage={uploadImage} onSave={saveCategory} text={text} />)}
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div><h2 className="display-font text-2xl font-semibold">{text("إضافة صنف", "Add a dish")}</h2><p className="mt-1 text-sm text-[var(--color-text-secondary)]">{text("الأوصاف اختيارية؛ لا تضفها إلا بعد اعتمادها.", "Descriptions are optional; add only owner-approved copy.")}</p></div>
              </div>
              <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void saveItem(itemForm); }}>
                <select required aria-label="Category" value={itemForm.category_id} onChange={(event) => setItemForm({ ...itemForm, category_id: event.target.value })} className="field-control">
                  <option value="">{text("اختر القسم", "Choose category")}</option>
                  {categories.map((category) => <option key={category.id} value={category.id}>{lang === "ar" ? category.nameAr : category.nameEn}</option>)}
                </select>
                <input required aria-label="Dish name Arabic" placeholder="اسم الصنف بالعربية" value={itemForm.name_ar} onChange={(event) => setItemForm({ ...itemForm, name_ar: event.target.value })} className="field-control" />
                <input required aria-label="Dish name English" placeholder="Dish name in English" value={itemForm.name_en} onChange={(event) => setItemForm({ ...itemForm, name_en: event.target.value })} className="field-control" dir="ltr" />
                <input required aria-label="Price EGP" type="number" min="0" step="0.01" inputMode="decimal" placeholder="Price (EGP)" value={itemForm.price} onChange={(event) => setItemForm({ ...itemForm, price: event.target.value })} className="field-control" />
                <input required aria-label="Dish display order" type="number" min="0" step="1" placeholder="Display order" value={itemForm.sort_order} onChange={(event) => setItemForm({ ...itemForm, sort_order: event.target.value })} className="field-control" />
                <textarea aria-label="Arabic description" placeholder="وصف بالعربية (اختياري)" value={itemForm.description_ar} onChange={(event) => setItemForm({ ...itemForm, description_ar: event.target.value })} className="field-control" />
                <textarea aria-label="English description" placeholder="English description (optional)" dir="ltr" value={itemForm.description_en} onChange={(event) => setItemForm({ ...itemForm, description_en: event.target.value })} className="field-control" />
                <div className="flex flex-wrap items-center gap-3">
                  <button disabled={busy} className="btn-4you btn-4you--gold">{text("إضافة الصنف", "Add dish")}</button>
                  <label className="btn-4you btn-4you--outline cursor-pointer">{text("رفع صورة", "Upload photo")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { const image_url = await uploadImage(file); setItemForm({ ...itemForm, image_url }); } catch (error) { reportError(error); } }} /></label>
                </div>
                {itemForm.image_url && <img src={itemForm.image_url} alt="" className="h-16 w-20 rounded-lg object-cover" />}
              </form>
            </section>

            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <h2 className="display-font text-2xl font-semibold">{text("الأصناف", "Dishes")} <span className="text-base text-[var(--color-text-secondary)]">({items.length})</span></h2>
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={text("ابحث عن صنف…", "Search dishes…")} className="field-control sm:max-w-xs" />
              </div>
              <div className="mt-4 flex flex-col gap-3">
                {filteredItems.map((item) => <ItemEditor key={item.id} item={item} categoryId={item.categoryId} categories={categories} busy={busy} uploadImage={uploadImage} onSave={saveItem} text={text} />)}
                {filteredItems.length === 0 && <p className="text-sm text-[var(--color-text-secondary)]">{text("لا توجد أصناف.", "No dishes found.")}</p>}
              </div>
            </section>
          </div>
        )}

        {activeTab === "reservations" && <ReservationInbox />}

        {activeTab === "copy" && (
          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><h2 className="display-font text-2xl font-semibold">{text("تحرير نصوص الموقع", "Edit all public copy")}</h2><p className="mt-1 text-sm text-[var(--color-text-secondary)]">{text("كل النصوص القابلة للتحرير باللغتين. استخدم بحث المتصفح للعثور على حقل.", "Every editable public string in both languages. Use browser find to locate a field.")}</p></div>
              <button type="button" disabled={busy} onClick={() => void saveCopy()} className="btn-4you btn-4you--gold">{text("حفظ النصوص", "Save copy")}</button>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {COPY_GROUPS.map((group) => {
                const keys = COPY_KEYS.filter((key) => key.split(".")[0] === group);
                return <details key={group} className="rounded-xl border border-[var(--color-border)] p-4">
                  <summary className="cursor-pointer font-semibold">{group} <span className="text-xs text-[var(--color-text-secondary)]">({keys.length})</span></summary>
                  <div className="mt-4 flex flex-col gap-4">
                    {keys.map((key) => <div key={key} className="grid gap-2 border-t border-[var(--color-border)] pt-3 lg:grid-cols-[180px_1fr_1fr]">
                      <code className="break-all text-xs text-[var(--color-text-secondary)]">{key}</code>
                      {(["ar", "en"] as const).map((language) => {
                        const value = translations?.[language]?.[key] ?? I18N[language][key];
                        const change = (nextValue: string) => setTranslations((current) => ({
                          ...current,
                          [language]: { ...current?.[language], [key]: nextValue },
                        }));
                        return value.length > 90
                          ? <textarea key={language} aria-label={`${key} ${language}`} dir={language === "ar" ? "rtl" : "ltr"} value={value} onChange={(event) => change(event.target.value)} className="field-control min-h-24 text-sm" />
                          : <input key={language} aria-label={`${key} ${language}`} dir={language === "ar" ? "rtl" : "ltr"} value={value} onChange={(event) => change(event.target.value)} className="field-control text-sm" />;
                      })}
                    </div>)}
                  </div>
                </details>;
              })}
            </div>
          </section>
        )}

        {activeTab === "media" && (
          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><h2 className="display-font text-2xl font-semibold">{text("الصور والخلفيات", "Photos and backgrounds")}</h2><p className="mt-1 text-sm text-[var(--color-text-secondary)]">{text("الصور المنشورة تكون عامة؛ الرفع متاح لحساب المالك فقط.", "Published images are public; uploads are restricted to the owner account.")}</p></div>
              <button type="button" disabled={busy} onClick={() => void saveMedia()} className="btn-4you btn-4you--gold">{text("حفظ الصور", "Save images")}</button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {MEDIA_FIELDS.map(([key, label]) => <div key={key} className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] p-4">
                <label className="text-sm font-semibold" htmlFor={`media-${key}`}>{label}</label>
                <input id={`media-${key}`} type="url" dir="ltr" value={media[key] || ""} onChange={(event) => setMedia({ ...media, [key]: event.target.value })} placeholder="/img/… or image URL" className="field-control text-xs" />
                <label className="btn-4you btn-4you--outline min-h-10 cursor-pointer text-xs">{text("رفع صورة", "Upload image")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { const imageUrl = await uploadImage(file); setMedia((current) => ({ ...current, [key]: imageUrl })); } catch (error) { reportError(error); } }} /></label>
                {media[key] && <img src={media[key]} alt="" loading="lazy" className="h-32 w-full rounded-lg object-cover" />}
              </div>)}
            </div>
          </section>
        )}

        {activeTab === "settings" && (
          <form onSubmit={saveBusinessSettings} className="grid gap-6 lg:grid-cols-2">
            <section className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <h2 className="display-font text-2xl font-semibold">{text("إعدادات التأمين", "Deposit settings")}</h2>
              <label className="flex flex-col gap-2 text-sm"><span>{text("مبلغ التأمين لكل حجز (EGP)", "Flat deposit per reservation (EGP)")}</span><input type="number" min="0" step="0.01" inputMode="decimal" value={deposit} onChange={(event) => setDeposit(event.target.value)} className="field-control" /></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("رقم استلام التحويل", "Transfer receiving number")}</span><input dir="ltr" value={receivingNumber} onChange={(event) => setReceivingNumber(event.target.value)} className="field-control" /></label>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={payerPhone} onChange={(event) => setPayerPhone(event.target.checked)} className="h-5 w-5 accent-[var(--color-accent-text)]" /><span>{text("طلب هاتف الدافع", "Collect payer phone")}</span></label>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={transferProof} onChange={(event) => setTransferProof(event.target.checked)} className="h-5 w-5 accent-[var(--color-accent-text)]" /><span>{text("طلب صورة إثبات التحويل", "Require transfer proof")}</span></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("طرق التحويل المقبولة (طريقة في كل سطر)", "Accepted transfer methods (one per line)")}</span><textarea rows={3} value={acceptedTransferMethodsText} onChange={(event) => setAcceptedTransferMethodsText(event.target.value)} className="field-control" /></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("الأوقات المتاحة (صيغة HH:MM، وقت في كل سطر)", "Available times (HH:MM, one per line)")}</span><textarea rows={5} value={availableTimesText} onChange={(event) => setAvailableTimesText(event.target.value)} placeholder="HH:MM" dir="ltr" className="field-control" /></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("الحد الأقصى للضيوف في الطلب", "Maximum guests per request")}</span><input type="number" min="1" max="100" step="1" value={maxPartySize} onChange={(event) => setMaxPartySize(event.target.value)} className="field-control" /></label>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={bookingEnabled} onChange={(event) => setBookingEnabled(event.target.checked)} className="h-5 w-5 accent-[var(--color-accent-text)]" /><span>{text("تفعيل استقبال طلبات الحجز", "Enable reservation requests")}</span></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("العنوان بالعربية", "Address in Arabic")}</span><input value={addressAr} onChange={(event) => setAddressAr(event.target.value)} className="field-control" /></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("العنوان بالإنجليزية", "Address in English")}</span><input dir="ltr" value={addressEn} onChange={(event) => setAddressEn(event.target.value)} className="field-control" /></label>
              <label className="flex flex-col gap-2 text-sm"><span>{text("رابط الخريطة", "Map directions URL")}</span><input type="url" dir="ltr" value={mapUrl} onChange={(event) => setMapUrl(event.target.value)} className="field-control" /></label>
              <button disabled={busy} className="btn-4you btn-4you--gold self-start">{text("حفظ الإعدادات", "Save settings")}</button>
            </section>
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
              <h2 className="display-font text-2xl font-semibold">{text("حدود النسخة الحالية", "Current production boundary")}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">{text("يظل استقبال الطلبات متوقفًا افتراضيًا. للتفعيل، أدخل مبلغ التأمين ورقم الاستلام وطرق التحويل والأوقات المعتمدة والحد الأقصى للضيوف؛ لا تُخمن ساعات العمل أو السعة. الطلبات لا تتأكد تلقائيًا، وإثباتات التحويل خاصة ولا يراها إلا المالك.", "Requests stay disabled by default. Before enabling, enter the approved deposit, receiving number, transfer methods, time slots, and guest limit; do not guess hours or capacity. Requests are never auto-confirmed, and transfer evidence is private to the owner.")}</p>
            </section>
          </form>
        )}
      </div>
    </section>
  );
}

function AdminNotice({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="container-4you py-12 md:py-20"><div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl md:p-9"><p className="eyebrow">4YOU · ADMIN</p><h1 className="display-font mt-2 text-3xl font-semibold">{title}</h1><div className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">{children}</div></div></section>;
}

function CategoryEditor({
  category,
  busy,
  uploadImage,
  onSave,
  text,
}: {
  category: CmsCategory;
  busy: boolean;
  uploadImage: (file: File) => Promise<string>;
  onSave: (draft: CategoryDraft, id?: string) => Promise<void>;
  text: (ar: string, en: string) => string;
}) {
  const [draft, setDraft] = useState(() => categoryDraft(category));
  const [error, setError] = useState("");
  return <details className="rounded-xl border border-[var(--color-border)] p-4">
    <summary className="cursor-pointer font-semibold">{category.nameAr} · {category.nameEn} <span className="text-xs text-[var(--color-text-secondary)]">({category.items.length})</span></summary>
    <form className="mt-4 grid gap-3" onSubmit={(event) => { event.preventDefault(); void onSave(draft, category.id); }}>
      <input required aria-label="Category slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} className="field-control" dir="ltr" />
      <input required aria-label="Arabic category name" value={draft.name_ar} onChange={(event) => setDraft({ ...draft, name_ar: event.target.value })} className="field-control" />
      <input required aria-label="English category name" value={draft.name_en} onChange={(event) => setDraft({ ...draft, name_en: event.target.value })} className="field-control" dir="ltr" />
      <input required aria-label="Category display order" type="number" min="0" step="1" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} className="field-control" />
      <input aria-label="Category image URL" type="url" dir="ltr" value={draft.image_url} onChange={(event) => setDraft({ ...draft, image_url: event.target.value })} className="field-control" />
      <label className="btn-4you btn-4you--outline min-h-10 cursor-pointer">{text("رفع صورة القسم", "Upload category image")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { setDraft({ ...draft, image_url: await uploadImage(file) }); setError(""); } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); } }} /></label>
      {draft.image_url && <img src={draft.image_url} alt="" className="h-24 w-full rounded-lg object-cover" />}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.is_published} onChange={(event) => setDraft({ ...draft, is_published: event.target.checked })} />{text("منشور", "Published")}</label>
      {error && <p role="alert" className="text-sm text-[var(--color-danger)]">{error}</p>}
      <button disabled={busy} className="btn-4you btn-4you--gold self-start">{text("حفظ القسم", "Save category")}</button>
    </form>
  </details>;
}

function ItemEditor({
  item,
  categoryId,
  categories,
  busy,
  uploadImage,
  onSave,
  text,
}: {
  item: CmsItem;
  categoryId: string;
  categories: CmsCategory[];
  busy: boolean;
  uploadImage: (file: File) => Promise<string>;
  onSave: (draft: ItemDraft, id?: string) => Promise<void>;
  text: (ar: string, en: string) => string;
}) {
  const [draft, setDraft] = useState(() => itemDraft(item, categoryId));
  const [error, setError] = useState("");
  return <details className="rounded-xl border border-[var(--color-border)] p-4">
    <summary className="cursor-pointer">{item.nameAr} · {item.nameEn} <span className="text-xs text-[var(--color-text-secondary)]">— {item.price} EGP</span></summary>
    <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); void onSave(draft, item.id); }}>
      <select aria-label="Dish category" value={draft.category_id} onChange={(event) => setDraft({ ...draft, category_id: event.target.value })} className="field-control">{categories.map((category) => <option key={category.id} value={category.id}>{category.nameAr} · {category.nameEn}</option>)}</select>
      <input required aria-label="Dish name Arabic" value={draft.name_ar} onChange={(event) => setDraft({ ...draft, name_ar: event.target.value })} className="field-control" />
      <input required aria-label="Dish name English" dir="ltr" value={draft.name_en} onChange={(event) => setDraft({ ...draft, name_en: event.target.value })} className="field-control" />
      <input required aria-label="Dish price EGP" type="number" min="0" step="0.01" inputMode="decimal" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} className="field-control" />
      <input required aria-label="Dish display order" type="number" min="0" step="1" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} className="field-control" />
      <textarea aria-label="Dish description Arabic" value={draft.description_ar} onChange={(event) => setDraft({ ...draft, description_ar: event.target.value })} placeholder="وصف بالعربية" className="field-control" />
      <textarea aria-label="Dish description English" dir="ltr" value={draft.description_en} onChange={(event) => setDraft({ ...draft, description_en: event.target.value })} placeholder="English description" className="field-control" />
      <input aria-label="Dish image URL" type="url" dir="ltr" value={draft.image_url} onChange={(event) => setDraft({ ...draft, image_url: event.target.value })} className="field-control" />
      <label className="btn-4you btn-4you--outline min-h-11 cursor-pointer">{text("رفع صورة", "Upload photo")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { setDraft({ ...draft, image_url: await uploadImage(file) }); setError(""); } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); } }} /></label>
      {draft.image_url && <img src={draft.image_url} alt="" className="h-16 w-24 rounded-lg object-cover" />}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.is_published} onChange={(event) => setDraft({ ...draft, is_published: event.target.checked })} />{text("منشور", "Published")}</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.is_available} onChange={(event) => setDraft({ ...draft, is_available: event.target.checked })} />{text("متاح", "Available")}</label>
      {error && <p role="alert" className="text-sm text-[var(--color-danger)] sm:col-span-2">{error}</p>}
      <button disabled={busy} className="btn-4you btn-4you--gold self-start">{text("حفظ الصنف", "Save dish")}</button>
    </form>
  </details>;
}
