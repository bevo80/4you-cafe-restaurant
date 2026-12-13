"use client";

import React, { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useDishSlideReveal } from "@/lib/useDishSlideReveal";
import { useDemoSettings } from "@/context/DemoSettingsContext";

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4305.942954289608!2d31.330331299999997!3d30.0957352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458150013aa3471%3A0xdd4d64233032dbc1!2s4You%20Caf%C3%A9%20%26%20Restuarant!5e1!3m2!1sen!2seg!4v1797159776370!5m2!1sen!2seg";

export function MapSection() {
  const { t, lang } = useLanguage();
  const { settings } = useDemoSettings();
  const address = lang === "ar" ? settings.business?.addressAr : settings.business?.addressEn;
  const mapUrl = settings.business?.mapUrl || "https://maps.app.goo.gl/ijFMa8hNWvkvBodW9";
  const sectionRef = useRef<HTMLElement>(null);
  useDishSlideReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-12 md:py-16" aria-labelledby="map-title">
      <div className="container-4you pb-8" aria-hidden="true">
        <div className="bottom-navigation-ornament">
          <span className="star-motif" />
        </div>
      </div>
      <div className="container-4you grid items-center gap-8 lg:grid-cols-12">
        <div className="dish-slide dish-slide--start flex flex-col items-start gap-4 lg:col-span-5">
          <p className="eyebrow">
            <span className="star-motif" aria-hidden="true" />
            <span>{t("map.eyebrow")}</span>
          </p>
          <h2 id="map-title" className="display-font text-3xl font-semibold md:text-4xl">
            {t("map.title")}
          </h2>
          <p className="flex flex-col gap-1 text-[var(--color-text-secondary)]">
            <span className="font-medium text-[var(--color-text-primary)]">{t("map.city")}</span>
            <span dir="ltr" className="text-sm">
              {address || "4st Shebin, Salah El Din Square, Heliopolis"}
            </span>
          </p>
          <p className="text-sm text-[var(--color-text-secondary)]">{t("map.note")}</p>
          <a
            className="btn-4you btn-4you--outline"
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t("map.open")}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="dish-slide dish-slide--end map-frame lg:col-span-7">
          <iframe
            title={t("map.titleAttr")}
            src={MAP_EMBED_SRC}
            width={960}
            height={600}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
