"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoSettings } from "@/context/DemoSettingsContext";
import { getTodayIso, SLOTS } from "@/lib/i18n";
import { writeBookingDraft } from "@/lib/storage";
import { useDishSlideReveal } from "@/lib/useDishSlideReveal";
import { getSiteMedia } from "@/lib/siteContent";
import { MapSection } from "@/components/MapSection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const SIGNATURE_DISHES = [
  { nameKey: "sig.1.name", catKey: "sig.1.cat", price: 265.99, img: "/img/story-chef.jpg" },
  { nameKey: "sig.2.name", catKey: "sig.2.cat", price: 174.99, img: "/img/accent-dessert.jpg" },
  { nameKey: "sig.3.name", catKey: "sig.3.cat", price: 339.99, img: "/img/hero-dining.jpg" },
  { nameKey: "sig.4.name", catKey: "sig.4.cat", price: 104.99, img: "/img/coffee-cups.jpg" },
  { nameKey: "sig.5.name", catKey: "sig.5.cat", price: 109.99, img: "/img/band-interior.jpg" },
  { nameKey: "sig.6.name", catKey: "sig.6.cat", price: 84.99, img: "/img/accent-dessert.jpg" },
] as const;

export function HomeClient() {
  const router = useRouter();
  const { t, price, party, time, lang } = useLanguage();
  const { settings } = useDemoSettings();

  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [guests, setGuests] = useState("");
  const todayIso = getTodayIso();

  const pageRef = useRef<HTMLDivElement>(null);
  useDishSlideReveal(pageRef);

  const customTitle = settings.site?.title?.trim();
  const customBg =
    getSiteMedia(settings.media, "home.hero.background", "") ||
    settings.site?.background?.trim();
  const lowerPageBackground =
    getSiteMedia(settings.media, "home.bottom.background", "/img/band-interior.jpg");
  const address =
    (lang === "ar" ? settings.business?.addressAr : settings.business?.addressEn) ||
    "4st Shebin, Salah El Din Square, Heliopolis";
  const mapUrl = settings.business?.mapUrl || "https://maps.app.goo.gl/ijFMa8hNWvkvBodW9";

  // Lazy-load GSAP + ScrollTrigger for scroll-rotating plate and staggered storytelling
  useEffect(() => {
    if (typeof window === "undefined") return;
    const canAnimate = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    ).matches;
    if (!canAnimate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !pageRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          // Scroll-driven rotating culinary plate (works on mobile & desktop, transform-only)
          gsap.fromTo(
            ".gsap-plate-disc",
            { rotate: 0 },
            {
              rotate: 360,
              ease: "none",
              scrollTrigger: {
                trigger: ".gsap-plate-section",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );

          // Counter-rotating orbital gold ring
          gsap.fromTo(
            ".gsap-plate-orbit",
            { rotate: 0 },
            {
              rotate: -120,
              ease: "none",
              scrollTrigger: {
                trigger: ".gsap-plate-section",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );

          if (isDesktop) {
            gsap.fromTo(
              ".gsap-hero-arch",
              { yPercent: -3 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: ".gsap-hero-section",
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }, pageRef);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const handleQuickBooking = (event: React.FormEvent) => {
    event.preventDefault();
    writeBookingDraft({ date, time: slot, party: guests });
    router.push("/reserve");
  };

  const handleCardPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    card.classList.add("is-lit");
  };

  const handleCardPointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.classList.remove("is-lit");
  };

  return (
    <div ref={pageRef}>
      {/* Hero — Rich atmospheric photo backdrop */}
      <section
        className="gsap-hero-section photo-backdrop py-14 text-[var(--color-dark-text-primary)] md:py-24"
        data-theme="dark"
      >
        <img
          src={customBg || "/img/band-interior.jpg"}
          alt=""
          aria-hidden="true"
          className="photo-backdrop__img opacity-45"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        {/* Subtle Gold Hour "4" motif */}
        <span
          aria-hidden="true"
          className="display-font pointer-events-none absolute -top-10 inset-inline-end-6 select-none text-[16rem] font-bold leading-none text-[var(--color-dark-accent)] opacity-[0.07] md:text-[24rem]"
        >
          4
        </span>

        <div className="container-4you relative grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-start gap-5 lg:col-span-6"
          >
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("home.eyebrow")}</span>
            </p>

            <h1 className="display-font text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {customTitle || t("home.title")}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-lg">
              {t("home.lede")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href="/reserve" variant="gold">
                {t("cta.book")}
              </Button>
              <Button href="/menu" variant="outline">
                {t("cta.explore")}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.56, ease: [0.23, 1, 0.32, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="gsap-hero-arch arch-frame relative mx-auto max-w-lg border border-[var(--color-dark-accent)]/30 bg-[var(--color-dark-surface)]">
              <Image
                src={getSiteMedia(settings.media, "home.hero.image", "/img/hero-dining.jpg")}
                alt={t("home.heroAlt")}
                width={900}
                height={1080}
                priority
                className="aspect-[5/6] w-full object-cover"
              />
            </div>

            <div className="mt-4 inline-flex items-center gap-5 rounded-2xl border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-surface)]/95 px-5 py-3 text-[var(--color-dark-text-primary)] shadow-2xl backdrop-blur-md sm:absolute sm:-bottom-4 sm:inset-inline-start-4 sm:mt-0">
              <div>
                <strong className="display-font block text-2xl font-bold text-[var(--color-dark-accent)]">
                  183
                </strong>
                <span className="text-xs text-[var(--color-dark-text-secondary)]">
                  {t("home.stats.items")}
                </span>
              </div>
              <div className="h-8 w-px bg-[var(--color-dark-border)]" aria-hidden="true" />
              <div>
                <strong className="display-font block text-2xl font-bold text-[var(--color-dark-accent)]">
                  20
                </strong>
                <span className="text-xs text-[var(--color-dark-text-secondary)]">
                  {t("home.stats.categories")}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Dishes — Photo-backed cards */}
      <section className="overflow-x-clip py-14 md:py-20">
        <div className="container-4you flex flex-col gap-8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent"
            aria-hidden="true"
          />
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <p className="eyebrow">
                <span className="star-motif" aria-hidden="true" />
                <span>{t("home.signature.eyebrow")}</span>
              </p>
              <h2 className="display-font text-3xl font-semibold md:text-4xl">
                {t("home.signature.title")}
              </h2>
            </div>

            <Button href="/menu" variant="outline">
              {t("home.signature.link")}
            </Button>
          </div>

          <div className="gsap-sig-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SIGNATURE_DISHES.map((dish, idx) => (
              <article
                key={dish.nameKey}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                data-theme="dark"
                style={{ transitionDelay: `${(idx % 3) * 55}ms` }}
                className={`dish-slide ${
                  idx % 2 === 0 ? "dish-slide--start" : "dish-slide--end"
                } signature-card group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-surface)] p-6 text-[var(--color-dark-text-primary)] shadow-md`}
              >
                <img
                  src={getSiteMedia(settings.media, dish.nameKey, dish.img)}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="signature-photo absolute inset-0 h-full w-full object-cover opacity-65"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100d0a] via-[#100d0a]/65 to-transparent"
                />

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-dark-accent)]">
                      {t(dish.catKey)}
                    </p>
                    <h3 className="display-font mt-1 text-2xl font-semibold text-[var(--color-dark-text-primary)]">
                      {t(dish.nameKey)}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-canvas)]/80 px-3 py-1 text-xs font-semibold text-[var(--color-dark-accent-strong)] backdrop-blur-sm">
                    {price(dish.price)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Rotating Culinary Plate & Story Showcase */}
      <section
        className="gsap-plate-section photo-backdrop py-16 text-[var(--color-dark-text-primary)] md:py-24"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "home.story.background", "/img/footer-interior.jpg")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="photo-backdrop__img opacity-35"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="plate-stage">
              <div className="plate-orbit gsap-plate-orbit" aria-hidden="true">
                <span className="star-motif absolute -top-1.5 left-1/2 -translate-x-1/2" />
                <span className="star-motif absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
              </div>
              <div className="plate-disc gsap-plate-disc">
                <div className="plate-disc__inner">
                  <Image
                    src={getSiteMedia(settings.media, "home.story.image", "/img/accent-dessert.jpg")}
                    alt={t("home.storyAlt")}
                    width={720}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("home.story.eyebrow")}</span>
            </p>
            <h2 className="display-font text-3xl font-semibold md:text-4xl">
              {t("home.story.title")}
            </h2>
            <p className="max-w-xl text-[var(--color-dark-text-secondary)]">
              {t("home.story.body")}
            </p>
            <div className="flex flex-wrap items-center gap-8 border-y border-[var(--color-dark-border)] py-4">
              <div>
                <strong className="display-font block text-3xl font-bold text-[var(--color-dark-accent)]">
                  183
                </strong>
                <span className="text-xs text-[var(--color-dark-text-secondary)]">
                  {t("home.stats.items")}
                </span>
              </div>
              <div>
                <strong className="display-font block text-3xl font-bold text-[var(--color-dark-accent)]">
                  20
                </strong>
                <span className="text-xs text-[var(--color-dark-text-secondary)]">
                  {t("home.stats.categories")}
                </span>
              </div>
            </div>
            <Button href="/menu" variant="gold">
              {t("home.story.link")}
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Booking Photo Band */}
      <section
        className="photo-backdrop py-16 text-[var(--color-dark-text-primary)] md:py-24"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "home.reserve.background", "/img/coffee-cups.jpg")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="photo-backdrop__img opacity-30"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative flex flex-col gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("home.reserve.eyebrow")}</span>
            </p>
            <h2 className="display-font text-3xl font-semibold md:text-4xl">
              {t("home.reserve.title")}
            </h2>
            <p className="text-[var(--color-dark-text-secondary)]">{t("home.reserve.body")}</p>
          </div>

          <form
            onSubmit={handleQuickBooking}
            className="grid gap-4 rounded-2xl border border-[var(--color-dark-accent)]/25 bg-[var(--color-dark-surface)]/90 p-5 backdrop-blur-md md:grid-cols-3 md:p-7"
          >
            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-[var(--color-dark-text-secondary)]">
                {t("home.reserve.date")}
              </span>
              <input
                type="date"
                name="date"
                min={todayIso}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                dir="ltr"
                className="field-control"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-[var(--color-dark-text-secondary)]">
                {t("home.reserve.time")}
              </span>
              <select
                name="time"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="field-control"
              >
                <option value="">{t("home.reserve.time")}</option>
                {SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {time(s)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-[var(--color-dark-text-secondary)]">
                {t("home.reserve.guests")}
              </span>
              <select
                name="party"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="field-control"
              >
                <option value="">{t("home.reserve.guests")}</option>
                {Array.from({ length: 10 }, (_, idx) => idx + 1).map((n) => (
                  <option key={n} value={String(n)}>
                    {party(n)}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:items-center md:col-span-3">
              <p className="text-xs text-[var(--color-dark-text-subtle)]">
                {t("home.reserve.note")}
              </p>
              <Button type="submit" variant="gold" className="w-full sm:w-auto">
                {t("home.reserve.submit")}
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Visit Block */}
      <section className="py-14 md:py-20">
        <div className="container-4you grid gap-6 lg:grid-cols-12">
          <Card className="flex flex-col items-start gap-4 p-7 lg:col-span-6">
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("home.visit.eyebrow")}</span>
            </p>
            <h2 className="display-font text-3xl font-semibold">{t("home.visit.title")}</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              <strong className="block text-[var(--color-text-primary)]">
                {t("home.visit.address")}
              </strong>
              <span dir="ltr">{address}</span>
            </p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-4you btn-4you--outline"
            >
              {t("home.visit.directions")}
            </a>
          </Card>

          <Card
            surface="dark"
            className="photo-backdrop flex flex-col justify-center gap-3 p-7 lg:col-span-6"
          >
            <img
              src={getSiteMedia(settings.media, "home.visit.background", "/img/story-chef.jpg")}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="photo-backdrop__img opacity-25"
            />
            <div className="photo-backdrop__scrim" aria-hidden="true" />
            <div className="relative z-10 flex flex-col gap-3">
              <h3 className="display-font text-2xl font-semibold">{t("home.visit.cardTitle")}</h3>
              <p className="text-[var(--color-dark-text-secondary)]">{t("home.visit.cardBody")}</p>
              <div className="pt-2">
                <Button href="/reserve" variant="gold">
                  {t("cta.book")}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="relative isolate h-28 overflow-hidden border-y border-[var(--color-dark-accent)]/25 md:h-36"
      >
        <img
          src={lowerPageBackground}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,14,.9),rgba(18,16,14,.38),rgba(18,16,14,.9))]" />
        <div className="relative flex h-full items-center justify-center gap-5">
          <span className="h-px w-14 bg-[var(--color-dark-accent)]/65 md:w-24" />
          <span className="display-font text-5xl text-[var(--color-dark-accent-strong)]/85 md:text-7xl">4</span>
          <span className="star-motif" />
          <span className="h-px w-14 bg-[var(--color-dark-accent)]/65 md:w-24" />
        </div>
      </div>
      <MapSection />
    </div>
  );
}
