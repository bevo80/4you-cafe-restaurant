import type {
  BookingDraft,
  Lang,
  ReservationOptions,
  ReservationRequest,
  SiteSettings,
} from "@/types/domain";

export const STORAGE_KEYS = {
  lang: "4you-lang",
  booking: "4you-booking",
  reservations: "4you-demo-reservations-v1",
  settings: "4you-prototype-settings-v1",
} as const;

export const DEFAULT_RESERVATION_OPTIONS: ReservationOptions = {
  payerPhone: true,
  transferProof: true,
  bookingEnabled: false,
  availableTimes: [],
  maxPartySize: null,
};

export function readLang(): Lang {
  if (typeof window === "undefined") return "ar";
  try {
    return window.localStorage.getItem(STORAGE_KEYS.lang) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

export function writeLang(lang: Lang): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.lang, lang);
  } catch {
    /* ignore storage failures */
  }
}

export function readBookingDraft(): BookingDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEYS.booking);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BookingDraft> | null;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      date: String(parsed.date || ""),
      time: String(parsed.time || ""),
      party: String(parsed.party || ""),
    };
  } catch {
    return null;
  }
}

export function writeBookingDraft(draft: BookingDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEYS.booking, JSON.stringify(draft));
  } catch {
    /* ignore storage failures */
  }
}

export function clearBookingDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEYS.booking);
  } catch {
    /* ignore storage failures */
  }
}

export function readDemoSettings(): SiteSettings {
  const fallback: SiteSettings = { items: {}, site: {}, deposit: "" };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SiteSettings> | null;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return fallback;
    }
    return {
      items:
        parsed.items && typeof parsed.items === "object" && !Array.isArray(parsed.items)
          ? parsed.items
          : {},
      site:
        parsed.site && typeof parsed.site === "object" && !Array.isArray(parsed.site)
          ? parsed.site
          : {},
      deposit: typeof parsed.deposit === "string" ? parsed.deposit : String(parsed.deposit ?? ""),
      reservationOptions: parsed.reservationOptions
        ? {
            payerPhone: Boolean(parsed.reservationOptions.payerPhone),
            transferProof: Boolean(parsed.reservationOptions.transferProof),
            bookingEnabled: Boolean(parsed.reservationOptions.bookingEnabled),
            availableTimes: Array.isArray(parsed.reservationOptions.availableTimes)
              ? parsed.reservationOptions.availableTimes.filter(
                  (value): value is string => typeof value === "string"
                )
              : [],
            maxPartySize:
              typeof parsed.reservationOptions.maxPartySize === "number"
                ? parsed.reservationOptions.maxPartySize
                : null,
          }
        : undefined,
      acceptedTransferMethods: Array.isArray(parsed.acceptedTransferMethods)
        ? parsed.acceptedTransferMethods.filter(
            (value): value is string => typeof value === "string"
          )
        : [],
    };
  } catch {
    return fallback;
  }
}

export function writeDemoSettings(settings: SiteSettings): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function readDemoReservations(): ReservationRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.reservations);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed)
      ? parsed.filter((item): item is ReservationRequest => Boolean(item && typeof item === "object"))
      : [];
  } catch {
    return [];
  }
}

export function writeDemoReservations(requests: ReservationRequest[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(requests));
    return true;
  } catch {
    return false;
  }
}

export function clearAllDemoData(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS.settings);
    window.localStorage.removeItem(STORAGE_KEYS.reservations);
  } catch {
    /* ignore */
  }
}
