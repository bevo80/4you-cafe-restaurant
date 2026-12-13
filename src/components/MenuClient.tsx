"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoSettings } from "@/context/DemoSettingsContext";
import { getCategoryImage, MENU_DATA } from "@/lib/menu";
import { normalizeSearch } from "@/lib/i18n";
import { useDishSlideReveal } from "@/lib/useDishSlideReveal";
import { getSiteMedia } from "@/lib/siteContent";
import { MapSection } from "@/components/MapSection";

export function MenuClient() {
  const { lang, t, price, itemCount } = useLanguage();
  const { settings, menuCategories, cmsEnabled } = useDemoSettings();
  const sourceCategories = cmsEnabled ? menuCategories : MENU_DATA.categories;

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [showTopBtn, setShowTopBtn] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const activeCategoryRef = useRef(activeCategory);

  const normalizedQuery = useMemo(() => normalizeSearch(query), [query]);

  const filteredCategories = useMemo(() => {
    const itemOverrides = settings.items || {};
    return sourceCategories
      .map((category) => {
        const catMatch =
          normalizedQuery &&
          (normalizeSearch(category.nameAr).includes(normalizedQuery) ||
            normalizeSearch(category.nameEn).includes(normalizedQuery));

        const items = category.items
          .map((item) => {
            const override = itemOverrides[item.nameEn];
            return {
              ...item,
              price: override?.price !== undefined ? override.price : item.price,
              image:
                override?.image ||
                item.imageUrl ||
                getCategoryImage(category.slug),
            };
          })
          .filter((item) => {
            if (!normalizedQuery || catMatch) return true;
            return (
              normalizeSearch(item.nameAr).includes(normalizedQuery) ||
              normalizeSearch(item.nameEn).includes(normalizedQuery) ||
              String(item.price).includes(normalizedQuery)
            );
          });

        return { ...category, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [normalizedQuery, settings.items, sourceCategories]);

  const sourceTotal = sourceCategories.reduce((total, category) => total + category.items.length, 0);

  const shownCount = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  useDishSlideReveal(pageRef, shownCount);

  useEffect(() => {
    const onScrollTop = () => setShowTopBtn(window.scrollY > 480);
    window.addEventListener("scroll", onScrollTop, { passive: true });
    return () => window.removeEventListener("scroll", onScrollTop);
  }, []);

  // Sync sticky toolbar height for scroll-margin-block-start
  useEffect(() => {
    const toolbar = toolbarRef.current;
    if (!toolbar) return;
    const sync = () => {
      document.documentElement.style.setProperty(
        "--toolbar-h",
        `${Math.round(toolbar.getBoundingClientRect().height)}px`
      );
    };
    sync();
    window.addEventListener("resize", sync);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    observer?.observe(toolbar);
    return () => {
      window.removeEventListener("resize", sync);
      observer?.disconnect();
    };
  }, []);

  // Scroll spy when search is empty
  useEffect(() => {
    if (normalizedQuery) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const headerH = 84;
        const toolbarH = toolbarRef.current?.offsetHeight || 0;
        const offset = headerH + toolbarH + 16;
        let current = "all";
        for (const cat of filteredCategories) {
          const el = document.getElementById(`cat-${cat.slug}`);
          if (el && el.getBoundingClientRect().top <= offset) {
            current = cat.slug;
          }
        }
        if (activeCategoryRef.current !== current) {
          activeCategoryRef.current = current;
          setActiveCategory(current);
          const rail = document.getElementById("category-rail");
          const button = rail?.querySelector<HTMLButtonElement>(
            `[data-category-slug="${current}"]`
          );
          if (rail && button) {
            const railStyle = window.getComputedStyle(rail);
            const horizontallyScrollable =
              (railStyle.overflowX === "auto" || railStyle.overflowX === "scroll") &&
              rail.scrollWidth > rail.clientWidth;
            if (horizontallyScrollable) {
              const railBounds = rail.getBoundingClientRect();
              const buttonBounds = button.getBoundingClientRect();
              const needsScroll =
                buttonBounds.left < railBounds.left || buttonBounds.right > railBounds.right;
              if (needsScroll) {
                const prefersReduced = window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches;
                button.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                  behavior: prefersReduced ? "auto" : "smooth",
                });
              }
            }
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [filteredCategories, normalizedQuery]);

  // Lazy-load GSAP ScrollTrigger for scroll-linked rotating emblem & category reveals
  useEffect(() => {
    if (typeof window === "undefined") return;
    const canAnimate = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    ).matches;
    if (!canAnimate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !pageRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.fromTo(
            ".gsap-menu-plate",
            { rotate: 0 },
            {
              rotate: 240,
              ease: "none",
              scrollTrigger: {
                trigger: pageRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
              },
            }
          );

        }, pageRef);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const handleChipClick = (slug: string) => {
    if (query) setQuery("");
    activeCategoryRef.current = slug;
    setActiveCategory(slug);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

    if (slug === "all") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(`cat-${slug}`);
      target?.scrollIntoView({ behavior, block: "start" });
    });
  };

  return (
    <div ref={pageRef}>
      {/* Page Hero — Photo-backed with rotating culinary plate accent */}
      <section
        className="photo-backdrop border-b border-[var(--color-dark-border)] py-14 text-[var(--color-dark-text-primary)] md:py-20"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "menu.hero.background", "/img/hero-dining.jpg")}
          alt=""
          aria-hidden="true"
          className="photo-backdrop__img opacity-45"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative grid items-center gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-8">
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("menu.eyebrow")}</span>
            </p>
            <h1 className="display-font text-4xl font-semibold md:text-5xl">{t("menu.title")}</h1>
            <p className="max-w-xl text-[var(--color-dark-text-secondary)]">{t("menu.lede")}</p>
          </div>

          <div className="hidden justify-end md:col-span-4 md:flex">
            <div className="plate-disc gsap-menu-plate h-36 w-36 p-2">
              <div className="plate-disc__inner">
                <img
                  src={getSiteMedia(settings.media, "menu.hero.image", "/img/accent-dessert.jpg")}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Dark Glass Toolbar */}
      <div
        ref={toolbarRef}
        data-theme="dark"
        className="sticky top-[var(--header-h)] z-30 border-b border-[var(--color-dark-border)] bg-[var(--color-dark-canvas)]/92 py-4 text-[var(--color-dark-text-primary)] backdrop-blur-md"
      >
        <div className="container-4you flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative flex-1 sm:max-w-sm">
              <span className="sr-only">{t("menu.search")}</span>
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const next = e.target.value;
                  setQuery(next);
                  if (normalizeSearch(next)) {
                    activeCategoryRef.current = "all";
                    setActiveCategory("all");
                  }
                }}
                placeholder={t("menu.search")}
                className="field-control"
              />
            </label>

            <p
              id="menu-count"
              aria-live="polite"
              className="text-sm font-medium text-[var(--color-dark-text-secondary)]"
            >
              {shownCount} {t("menu.of")} {sourceTotal}
            </p>
          </div>

          <div
            id="category-rail"
            className="flex gap-2 overflow-x-auto pb-1 xl:flex-wrap xl:overflow-visible"
          >
            <button
              type="button"
              data-category-slug="all"
              onClick={() => handleChipClick("all")}
              aria-pressed={activeCategory === "all"}
              className={`relative shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeCategory === "all"
                  ? "border-[var(--color-dark-accent)] text-[var(--color-on-accent)]"
                  : "border-[var(--color-dark-border-strong)] bg-[var(--color-dark-surface)] text-[var(--color-dark-text-primary)] hover:border-[var(--color-dark-accent)]"
              }`}
            >
              {activeCategory === "all" && (
                <motion.span
                  layoutId="active-category-pill"
                  transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--color-dark-accent)]"
                />
              )}
              <span className="relative z-10">{t("menu.all")}</span>
            </button>
            {MENU_DATA.categories.map((cat) => {
              const pressed = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  data-category-slug={cat.slug}
                  onClick={() => handleChipClick(cat.slug)}
                  aria-pressed={pressed}
                  className={`relative shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    pressed
                      ? "border-[var(--color-dark-accent)] text-[var(--color-on-accent)]"
                      : "border-[var(--color-dark-border-strong)] bg-[var(--color-dark-surface)] text-[var(--color-dark-text-primary)] hover:border-[var(--color-dark-accent)]"
                  }`}
                >
                  {pressed && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--color-dark-accent)]"
                    />
                  )}
                  <span className="relative z-10">{lang === "ar" ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Sections — Photo-backed atmospheric surface */}
      <section
        className="photo-backdrop py-10 text-[var(--color-dark-text-primary)] md:py-14"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "menu.background", "/img/band-interior.jpg")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="photo-backdrop__img opacity-20"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative flex flex-col gap-12">
          {filteredCategories.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-surface)]/90 p-12 text-center backdrop-blur-md">
              <span className="star-motif" aria-hidden="true" />
              <h2 className="display-font text-2xl font-semibold">{t("menu.emptyTitle")}</h2>
              <p className="text-sm text-[var(--color-dark-text-secondary)]">
                {t("menu.emptyBody")}
              </p>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <section
                key={category.slug}
                id={`cat-${category.slug}`}
                className="menu-section flex flex-col gap-5"
              >
                <div className="photo-backdrop flex items-center justify-between gap-4 rounded-2xl border border-[var(--color-dark-border)] px-5 py-4">
                  <img
                    src={category.imageUrl || getCategoryImage(category.slug)}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="photo-backdrop__img opacity-35"
                  />
                  <div className="photo-backdrop__scrim" aria-hidden="true" />

                  <div className="relative z-10 flex items-center gap-3">
                    <span className="star-motif" aria-hidden="true" />
                    <h2 className="display-font text-2xl font-semibold md:text-3xl">
                      {lang === "ar" ? category.nameAr : category.nameEn}
                    </h2>
                  </div>
                  <span className="relative z-10 rounded-full border border-[var(--color-dark-accent)]/35 bg-[var(--color-dark-canvas)]/75 px-3 py-1 text-xs font-semibold text-[var(--color-dark-accent-strong)]">
                    {itemCount(category.items.length)}
                  </span>
                </div>

                <div className="grid gap-4 overflow-x-clip md:grid-cols-2">
                  {category.items.map((item, idx) => (
                    <article
                      key={`${category.slug}-${item.nameEn}`}
                      style={{ transitionDelay: `${(idx % 4) * 35}ms` }}
                      className={`dish-slide ${
                        idx % 2 === 0 ? "dish-slide--start" : "dish-slide--end"
                      } signature-card group flex items-center gap-4 rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-surface)]/88 p-3.5 backdrop-blur-sm`}
                    >
                      <div className="h-18 w-24 shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={item.image}
                          alt=""
                          width={96}
                          height={72}
                          loading="lazy"
                          decoding="async"
                          className="signature-photo h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-base font-medium text-[var(--color-dark-text-primary)]">
                            {lang === "ar" ? item.nameAr : item.nameEn}
                          </h3>
                          <span className="shrink-0 text-sm font-semibold text-[var(--color-dark-accent)]">
                            {price(item.price)}
                          </span>
                        </div>
                        {!item.available && <span className="text-xs text-[var(--color-dark-text-secondary)]">{t("menu.unavailable")}</span>}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </section>

      <MapSection />

      {showTopBtn && (
        <button
          type="button"
          onClick={() => handleChipClick("all")}
          aria-label={lang === "ar" ? "العودة للأعلى" : "Back to top"}
          className="menu-top-button fixed bottom-5 inset-inline-end-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-dark-accent)] bg-[var(--color-dark-canvas)]/90 text-lg font-bold text-[var(--color-dark-accent)] shadow-xl backdrop-blur-md"
        >
          ↑
        </button>
      )}
    </div>
  );
}
