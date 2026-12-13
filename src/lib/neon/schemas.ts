import { z } from "zod";

const translationsSchema = z.object({
  ar: z.record(z.string(), z.string().max(5000)),
  en: z.record(z.string(), z.string().max(5000)),
});

export const settingsSchema = z
  .object({
    translations: translationsSchema,
    media: z.record(z.string(), z.string().max(2048)),
    deposit: z.string().regex(/^\d{0,8}(?:\.\d{0,2})?$/),
    reservationOptions: z.object({
      payerPhone: z.boolean(),
      transferProof: z.boolean(),
      bookingEnabled: z.boolean(),
      availableTimes: z
        .array(z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/))
        .max(24),
      maxPartySize: z.number().int().min(1).max(100).nullable(),
    }),
    receivingNumber: z.string().max(40),
    acceptedTransferMethods: z.array(z.string().trim().min(1).max(80)).max(8),
    business: z.object({
      addressAr: z.string().max(300),
      addressEn: z.string().max(300),
      mapUrl: z.string().max(2048),
    }),
  })
  .superRefine((settings, context) => {
    if (!settings.reservationOptions.bookingEnabled) return;
    if (!settings.deposit || Number(settings.deposit) <= 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["deposit"],
        message: "Set a positive deposit before enabling reservations.",
      });
    }
    if (settings.reservationOptions.availableTimes.length === 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reservationOptions", "availableTimes"],
        message: "Add at least one approved time slot before enabling reservations.",
      });
    }
    if (!settings.reservationOptions.maxPartySize) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reservationOptions", "maxPartySize"],
        message: "Set the maximum party size before enabling reservations.",
      });
    }
    if (!settings.receivingNumber.trim()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["receivingNumber"],
        message: "Set the deposit receiving number before enabling reservations.",
      });
    }
    if (settings.acceptedTransferMethods.length === 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["acceptedTransferMethods"],
        message: "Select at least one accepted transfer method.",
      });
    }
  });

export const categorySchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name_ar: z.string().trim().min(1).max(120),
  name_en: z.string().trim().min(1).max(120),
  image_url: z.string().max(2048),
  sort_order: z.number().int().min(0).max(10000),
  is_published: z.boolean(),
});

export const itemSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  name_ar: z.string().trim().min(1).max(120),
  name_en: z.string().trim().min(1).max(120),
  description_ar: z.string().max(2000),
  description_en: z.string().max(2000),
  price: z.number().finite().min(0).max(10000000),
  image_url: z.string().max(2048),
  sort_order: z.number().int().min(0).max(10000),
  is_available: z.boolean(),
  is_published: z.boolean(),
});
