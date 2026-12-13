import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MENU_DATA } from "@/lib/menu";
import { itemCountLabel, normalizeSearch, partyLabel } from "@/lib/i18n";
import {
  readBookingDraft,
  readDemoReservations,
  STORAGE_KEYS,
  writeBookingDraft,
  writeDemoSettings,
} from "@/lib/storage";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { DemoSettingsProvider } from "@/context/DemoSettingsContext";
import { MenuClient } from "@/components/MenuClient";
import { ReserveClient } from "@/components/ReserveClient";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/",
}));

function LangProbe() {
  const { lang, toggleLang } = useLanguage();
  return (
    <button type="button" onClick={toggleLang} data-testid="lang-probe">
      {lang}
    </button>
  );
}

describe("4YOU Phase 2 Parity Suite", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
    window.sessionStorage.clear();
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  });

  it("loads all 20 categories and 183 menu items at build time", () => {
    expect(MENU_DATA.categories).toHaveLength(20);
    expect(MENU_DATA.total).toBe(183);
  });

  it("preserves Arabic plural rules for guests and menu item counts", () => {
    expect(partyLabel(1, "ar")).toBe("ضيف واحد");
    expect(partyLabel(2, "ar")).toBe("ضيفان");
    expect(partyLabel(5, "ar")).toBe("5 ضيوف");
    expect(partyLabel(1, "en")).toBe("1 guest");
    expect(partyLabel(3, "en")).toBe("3 guests");

    expect(itemCountLabel(1, "ar")).toBe("صنف واحد");
    expect(itemCountLabel(2, "ar")).toBe("صنفان");
    expect(itemCountLabel(4, "ar")).toBe("4 أصناف");
    expect(itemCountLabel(12, "ar")).toBe("12 صنفًا");
  });

  it("normalizes Arabic & English search queries", () => {
    expect(normalizeSearch("أُم عَلِي")).toBe("ام علي");
    expect(normalizeSearch("  Chicken   Madness ")).toBe("chicken madness");
  });

  it("defaults to Arabic RTL and persists language toggle to localStorage", async () => {
    render(
      <DemoSettingsProvider>
        <LanguageProvider>
          <LangProbe />
        </LanguageProvider>
      </DemoSettingsProvider>
    );

    const btn = screen.getByTestId("lang-probe");
    expect(btn).toHaveTextContent("ar");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");

    fireEvent.click(btn);
    await waitFor(() => {
      expect(btn).toHaveTextContent("en");
      expect(document.documentElement.lang).toBe("en");
      expect(document.documentElement.dir).toBe("ltr");
      expect(window.localStorage.getItem(STORAGE_KEYS.lang)).toBe("en");
    });
  });

  it("filters menu by search and applies admin price overrides", async () => {
    writeDemoSettings({
      items: { "Cream of Chicken Soup": { price: 111.5 } },
      site: {},
      deposit: "",
    });

    render(
      <DemoSettingsProvider>
        <LanguageProvider>
          <MenuClient />
        </LanguageProvider>
      </DemoSettingsProvider>
    );

    expect(screen.getByText(/183 من 183/)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/111\.50 جنيه/)).toBeInTheDocument();
    });

    const searchInput = screen.getByRole("searchbox");
    fireEvent.change(searchInput, { target: { value: "بيتزا" } });
    await waitFor(() => {
      expect(screen.getByText(/5 من 183/)).toBeInTheDocument();
    });

    fireEvent.change(searchInput, { target: { value: "zzzz-no-match" } });
    await waitFor(() => {
      expect(screen.getByText("لا نتائج مطابقة")).toBeInTheDocument();
    });
  });

  it("keeps reservations disabled and does not save guest data without a configured backend", async () => {
    writeDemoSettings({
      items: {},
      site: {},
      deposit: "250",
      reservationOptions: {
        payerPhone: false,
        transferProof: false,
        bookingEnabled: false,
        availableTimes: [],
        maxPartySize: null,
      },
    });
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ configured: false }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      })
    );

    render(
      <DemoSettingsProvider>
        <LanguageProvider>
          <ReserveClient />
        </LanguageProvider>
      </DemoSettingsProvider>
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "إرسال طلب الحجز" })).toBeDisabled();
    });
    expect(screen.getByText(/لن يتم حفظ أي بيانات/)).toBeInTheDocument();
    expect(readDemoReservations()).toHaveLength(0);
  });

  it("submits a configured reservation to the server and never stores guest data locally", async () => {
    writeBookingDraft({ date: "2099-12-25", time: "19:00", party: "4" });
    expect(readBookingDraft()).toEqual({ date: "2099-12-25", time: "19:00", party: "4" });

    const settings = {
      items: {},
      site: {},
      deposit: "250",
      reservationOptions: {
        payerPhone: false,
        transferProof: false,
        bookingEnabled: true,
        availableTimes: ["19:00"],
        maxPartySize: 6,
      },
      translations: { ar: {}, en: {} },
      media: {},
      receivingNumber: "synthetic-test-number",
      acceptedTransferMethods: ["Test transfer"],
      business: { addressAr: "", addressEn: "", mapUrl: "" },
    };
    let submittedBody: BodyInit | null | undefined;
    vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      const url = input.toString();
      if (url === "/api/site-content") {
        return new Response(
          JSON.stringify({ configured: true, settings, menuCategories: MENU_DATA.categories }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url === "/api/reservations") {
        submittedBody = init?.body;
        return new Response(JSON.stringify({ id: "synthetic-id", status: "pending_verification" }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "Unexpected request." }), { status: 404 });
    });

    render(
      <DemoSettingsProvider>
        <LanguageProvider>
          <ReserveClient />
        </LanguageProvider>
      </DemoSettingsProvider>
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "إرسال طلب الحجز" })).toBeEnabled();
    });
    fireEvent.change(screen.getByLabelText("الاسم"), {
      target: { value: "Synthetic Guest" },
    });
    fireEvent.change(screen.getByLabelText("طريقة التحويل"), {
      target: { value: "Test transfer" },
    });
    fireEvent.click(screen.getByRole("button", { name: "إرسال طلب الحجز" }));

    await screen.findByText("تم إرسال طلب الحجز");
    expect(submittedBody).toBeInstanceOf(FormData);
    expect((submittedBody as FormData).get("name")).toBe("Synthetic Guest");
    expect((submittedBody as FormData).get("transfer_method")).toBe("Test transfer");
    expect(readDemoReservations()).toHaveLength(0);
  });
});
