"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export function SiteHeader() {
  const pathname = usePathname();
  const { t, toggleLang } = useLanguage();
  const [navOpen, setNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const html = document.documentElement;
        const maxScroll = Math.max(1, html.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        html.style.setProperty("--scroll-progress", String(progress));
        headerRef.current?.classList.toggle("is-scrolled", window.scrollY > 12);
        raf = 0;
      });
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setNavOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [navOpen]);

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/menu", label: t("nav.menu") },
    { href: "/reserve", label: t("nav.reserve") },
  ];

  return (
    <header
      ref={headerRef}
      className="site-header text-[var(--color-dark-text-primary)]"
      data-theme="dark"
    >
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>

      <div className="container-4you flex min-h-[var(--header-h)] items-center justify-between gap-4 py-2">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-full focus-visible:outline-[var(--color-dark-focus)]"
          aria-label="4YOU Cafe & Restaurant"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-surface)] p-1.5 shadow-sm">
            <Image
              src="/img/4you-logo-medallion.png"
              alt="4YOU"
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </span>
        </Link>

        <nav
          id="site-nav"
          aria-label={t("nav.label")}
          className={`${
            navOpen
              ? "fixed inset-x-4 top-[calc(var(--header-h)+8px)] z-50 flex flex-col gap-3 rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-canvas)] p-5 shadow-2xl"
              : "hidden"
          } md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setNavOpen(false)}
                    className={`inline-flex min-h-[40px] items-center rounded-full px-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--color-dark-accent)]/15 text-[var(--color-dark-accent-strong)]"
                        : "text-[var(--color-dark-text-secondary)] hover:text-[var(--color-dark-text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-2 pt-2 md:flex-row md:items-center md:gap-3 md:pt-0">
            <button
              type="button"
              onClick={() => {
                toggleLang();
                setNavOpen(false);
              }}
              aria-label={t("lang.switchAria")}
              className="btn-4you btn-4you--outline min-h-[40px] px-4 text-xs"
            >
              {t("lang.switch")}
            </button>

            <Link
              href="/reserve"
              onClick={() => setNavOpen(false)}
              className="btn-4you btn-4you--gold min-h-[40px] px-5 text-sm font-semibold text-[#191410]"
            >
              {t("cta.book")}
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("lang.switchAria")}
            className="btn-4you btn-4you--outline min-h-[40px] px-3 text-xs"
          >
            {t("lang.switch")}
          </button>

          <button
            type="button"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            onClick={() => setNavOpen((prev) => !prev)}
            className="btn-4you btn-4you--outline min-h-[40px] px-4 text-sm"
          >
            {t("nav.toggle")}
          </button>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
