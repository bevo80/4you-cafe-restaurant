"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { MenuCategory, SiteSettings } from "@/types/domain";
import { clearAllDemoData, readDemoSettings, STORAGE_KEYS, writeDemoSettings } from "@/lib/storage";
import { MENU_DATA } from "@/lib/menu";

interface DemoSettingsContextValue {
  settings: SiteSettings;
  menuCategories: MenuCategory[];
  cmsEnabled: boolean;
  cmsReady: boolean;
  cmsError: string;
  saveSettings: (next: SiteSettings) => Promise<boolean>;
  refreshSettings: () => Promise<void>;
  resetDemo: () => void;
}

const EMPTY_SETTINGS: SiteSettings = { items: {}, site: {}, deposit: "" };
const DEFAULT_CATEGORIES = MENU_DATA.categories;

const DemoSettingsContext = createContext<DemoSettingsContextValue | null>(null);

export function DemoSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(EMPTY_SETTINGS);
  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>(DEFAULT_CATEGORIES);
  const [cmsEnabled, setCmsEnabled] = useState(false);
  const [cmsReady, setCmsReady] = useState(false);
  const [cmsError, setCmsError] = useState("");

  const refreshSettings = useCallback(async () => {
    setCmsReady(false);
    setCmsError("");
    let backendConfigured = false;
    try {
      const response = await fetch("/api/site-content", { cache: "no-store" });
      const payload = await response.json();
      if (payload.configured === false) {
        setCmsEnabled(false);
        setSettings(readDemoSettings());
        setMenuCategories(DEFAULT_CATEGORIES);
        return;
      }

      backendConfigured = payload.configured === true;
      if (backendConfigured) setCmsEnabled(true);
      if (!response.ok) {
        throw new Error(payload.error || "Could not load site content.");
      }

      if (!payload.settings || !Array.isArray(payload.menuCategories)) {
        throw new Error("Site content response is invalid.");
      }

      setCmsEnabled(true);
      setSettings(payload.settings);
      setMenuCategories(payload.menuCategories);
    } catch (error) {
      if (!backendConfigured && process.env.NODE_ENV !== "production") {
        setCmsEnabled(false);
        setSettings(readDemoSettings());
        setMenuCategories(DEFAULT_CATEGORIES);
        setCmsError("");
        return;
      }
      const message = error instanceof Error ? error.message : String(error);
      console.error("Could not load public CMS content:", message);
      setCmsError(message);
    } finally {
      setCmsReady(true);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.settings || event.key === null) {
        void refreshSettings();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refreshSettings]);

  const saveSettings = useCallback(async (next: SiteSettings) => {
    if (!cmsEnabled) {
      const ok = writeDemoSettings(next);
      if (ok) setSettings(next);
      return ok;
    }

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...next,
          translations: next.translations || { ar: {}, en: {} },
          media: next.media || {},
          reservationOptions: {
            payerPhone: next.reservationOptions?.payerPhone ?? true,
            transferProof: next.reservationOptions?.transferProof ?? true,
            bookingEnabled: next.reservationOptions?.bookingEnabled ?? false,
            availableTimes: next.reservationOptions?.availableTimes ?? [],
            maxPartySize: next.reservationOptions?.maxPartySize ?? null,
          },
          acceptedTransferMethods: next.acceptedTransferMethods || [],
          receivingNumber: next.receivingNumber || "",
          business: next.business || { addressAr: "", addressEn: "", mapUrl: "" },
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Database rejected the update.");
      setSettings(next);
      setCmsError("");
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Could not save CMS settings:", message);
      setCmsError(message);
      return false;
    }
  }, [cmsEnabled]);

  const resetDemo = useCallback(() => {
    clearAllDemoData();
    setSettings(EMPTY_SETTINGS);
  }, []);

  return (
    <DemoSettingsContext.Provider
      value={{
        settings,
        menuCategories,
        cmsEnabled,
        cmsReady,
        cmsError,
        saveSettings,
        resetDemo,
        refreshSettings,
      }}
    >
      {children}
    </DemoSettingsContext.Provider>
  );
}

export function useDemoSettings(): DemoSettingsContextValue {
  const ctx = useContext(DemoSettingsContext);
  if (!ctx) {
    throw new Error("useDemoSettings must be used within a DemoSettingsProvider");
  }
  return ctx;
}
