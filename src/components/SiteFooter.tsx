"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoSettings } from "@/context/DemoSettingsContext";

export function SiteFooter() {
  const { t } = useLanguage();
  const { settings } = useDemoSettings();

  return (
    <footer
      className="site-footer py-12 md:py-16"
      data-theme="dark"
      style={{ "--footer-image": settings.media?.["footer.background"] ? `url("${settings.media["footer.background"]}")` : undefined } as React.CSSProperties}
    >
      <div className="container-4you flex flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--color-dark-border)] pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-surface)] p-2">
              <Image
                src="/img/4you-logo-medallion.png"
                alt="4YOU"
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="display-font text-xl font-semibold text-[var(--color-dark-text-primary)]">
                4YOU Cafe &amp; Restaurant
              </p>
              <p className="text-sm text-[var(--color-dark-text-secondary)]">
                {t("footer.tagline")}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm">
            <Link
              href="/"
              className="text-[var(--color-dark-text-secondary)] hover:text-[var(--color-dark-accent)]"
            >
              {t("nav.home")}
            </Link>
            <Link
              href="/menu"
              className="text-[var(--color-dark-text-secondary)] hover:text-[var(--color-dark-accent)]"
            >
              {t("nav.menu")}
            </Link>
            <Link
              href="/reserve"
              className="text-[var(--color-dark-text-secondary)] hover:text-[var(--color-dark-accent)]"
            >
              {t("nav.reserve")}
            </Link>
            <Link
              href="/credits"
              className="text-[var(--color-dark-text-secondary)] hover:text-[var(--color-dark-accent)]"
            >
              {t("footer.credits")}
            </Link>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 text-xs text-[var(--color-dark-text-subtle)] sm:flex-row sm:items-center">
          <p>{t("footer.prototype")}</p>
          <p>{t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
