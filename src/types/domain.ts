export type Lang = "ar" | "en";

export interface MenuItem {
  id?: string;
  categorySlug?: string;
  sourceKey?: string;
  nameAr: string;
  nameEn: string;
  price: number;
  descriptionAr?: string;
  descriptionEn?: string;
  imageUrl?: string;
  available?: boolean;
  published?: boolean;
  sortOrder?: number;
}

export interface MenuCategory {
  id?: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  items: MenuItem[];
  imageUrl?: string;
  published?: boolean;
  sortOrder?: number;
}

export interface MenuData {
  source: string;
  capturedAt: string;
  currency: string;
  priceDisplay: string;
  note: string;
  categories: MenuCategory[];
  total: number;
}

export interface BookingDraft {
  date: string;
  time: string;
  party: string;
}

export interface ReservationOptions {
  payerPhone: boolean;
  transferProof: boolean;
  bookingEnabled?: boolean;
  availableTimes?: string[];
  maxPartySize?: number | null;
}

export type ReservationStatus = "pending_verification" | "confirmed" | "rejected";
export type DepositStatus = "pending" | "verified" | "rejected";

export interface ReservationRequest {
  id: string;
  createdAt: string;
  status: ReservationStatus;
  date: string;
  time: string;
  party: string;
  name: string;
  notes: string;
  payerPhone: string;
  proof: string;
  evidenceEnabled: ReservationOptions;
  deposit: string;
  depositStatus?: DepositStatus;
  hasEvidence?: boolean;
  internalNote?: string;
  transferMethod?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface ItemOverride {
  price?: number;
  image?: string;
}

export interface SiteOverride {
  title?: string;
  background?: string;
}

export interface BusinessSettings {
  addressAr: string;
  addressEn: string;
  mapUrl: string;
}

export interface SiteSettings {
  items: Record<string, ItemOverride>;
  site: SiteOverride;
  deposit: string;
  reservationOptions?: ReservationOptions;
  translations?: Partial<Record<Lang, Record<string, string>>>;
  media?: Record<string, string>;
  receivingNumber?: string;
  acceptedTransferMethods?: string[];
  business?: BusinessSettings;
}
