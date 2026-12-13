"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="py-24 md:py-32">
      <div className="container-4you flex flex-col items-center gap-5 text-center">
        <p className="eyebrow">
          <span className="star-motif" aria-hidden="true" />
          <span>{t("notFound.eyebrow")}</span>
        </p>
        <h1 className="display-font text-4xl font-semibold md:text-5xl">{t("notFound.title")}</h1>
        <p className="max-w-md text-[var(--color-text-secondary)]">{t("notFound.body")}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/" className="btn-4you btn-4you--gold">
            {t("notFound.home")}
          </Link>
          <Link href="/menu" className="btn-4you btn-4you--outline">
            {t("cta.explore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
