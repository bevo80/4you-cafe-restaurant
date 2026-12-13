"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoSettings } from "@/context/DemoSettingsContext";
import { getTodayIso } from "@/lib/i18n";
import {
  clearBookingDraft,
  DEFAULT_RESERVATION_OPTIONS,
  readBookingDraft,
} from "@/lib/storage";
import { MapSection } from "@/components/MapSection";
import { Button } from "@/components/ui/Button";
import { getSiteMedia } from "@/lib/siteContent";

const MAX_PROOF_BYTES = 500 * 1024;

export function ReserveClient() {
  const { lang, t, price, party, time, date: formatDate } = useLanguage();
  const { settings, cmsEnabled } = useDemoSettings();

  const evidence = settings.reservationOptions ?? DEFAULT_RESERVATION_OPTIONS;
  const availableTimes = evidence.availableTimes ?? [];
  const acceptedTransferMethods = settings.acceptedTransferMethods ?? [];
  const maxPartySize = evidence.maxPartySize ?? 0;
  const bookingReady =
    cmsEnabled &&
    evidence.bookingEnabled === true &&
    Boolean(settings.deposit && Number(settings.deposit) > 0) &&
    Boolean(settings.receivingNumber?.trim()) &&
    availableTimes.length > 0 &&
    maxPartySize > 0 &&
    acceptedTransferMethods.length > 0;
  const receivingNumber = bookingReady ? settings.receivingNumber || "" : "";
  const todayIso = getTodayIso();

  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [resParty, setResParty] = useState("");
  const [transferMethod, setTransferMethod] = useState("");
  const [resName, setResName] = useState("");
  const [resNotes, setResNotes] = useState("");
  const [payerPhone, setPayerPhone] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultPanelRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const submitLockRef = useRef(false);
  const submissionIdRef = useRef(0);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const draft = readBookingDraft();
    if (draft) {
      if (draft.date) setResDate(draft.date);
      if (draft.time) setResTime(draft.time);
      if (draft.party) setResParty(draft.party);
    }
  }, []);

  // Scroll-rotating plate emblem in Reserve hero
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
            ".gsap-reserve-plate",
            { rotate: 0 },
            {
              rotate: 180,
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

  useEffect(
    () => () => {
      submissionIdRef.current += 1;
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    },
    []
  );

  const hasSummary = Boolean((resDate && resTime && resParty) || resName.trim());

  const showSubmissionResult = () => {
    setFormError("");
    clearBookingDraft();
    setIsExiting(true);
    const submissionId = submissionIdRef.current;
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      if (submissionIdRef.current !== submissionId) return;
      setSubmitted(true);
      requestAnimationFrame(() => {
        resultPanelRef.current?.focus({ preventScroll: true });
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        resultPanelRef.current?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      });
    }, 180);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitLockRef.current) return;
    setFormError("");
    if (!bookingReady) {
      setFormError(
        lang === "ar"
          ? "طلبات الحجز غير متاحة حاليًا."
          : "Reservation requests are not available right now."
      );
      return;
    }
    if (formRef.current && !formRef.current.reportValidity()) return;

    if (proofFile && evidence.transferProof && proofFile.size > MAX_PROOF_BYTES) {
      setFormError(
        lang === "ar"
          ? "يجب أن يكون حجم صورة التحويل أقل من 500KB."
          : "The transfer image must be smaller than 500 KB."
      );
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    submissionIdRef.current += 1;
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        body: new FormData(event.currentTarget),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Could not submit the reservation.");
      }
      showSubmissionResult();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : lang === "ar"
            ? "تعذر إرسال الطلب. حاول مرة أخرى."
            : "Could not submit the request. Please try again."
      );
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleNewRequest = () => {
    submissionIdRef.current += 1;
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    submitLockRef.current = false;
    setSubmitted(false);
    setIsSubmitting(false);
    setIsExiting(false);
    setResDate("");
    setResTime("");
    setResParty("");
    setTransferMethod("");
    setResName("");
    setResNotes("");
    setPayerPhone("");
    setProofFile(null);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    clearBookingDraft();
    requestAnimationFrame(() => {
      dateInputRef.current?.focus({ preventScroll: true });
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      formRef.current?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const handleCopyNumber = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(receivingNumber).then(() => {
        setCopiedNumber(true);
        setTimeout(() => setCopiedNumber(false), 2000);
      }).catch(() => setFormError(lang === "ar" ? "تعذر نسخ الرقم." : "Could not copy the number."));
    } else {
      setFormError(lang === "ar" ? "النسخ غير متاح في هذا المتصفح." : "Copying is not available in this browser.");
    }
  };

  return (
    <div ref={pageRef}>
      {/* Page Hero — Photo-backed with rotating coffee/dining emblem */}
      <section
        className="photo-backdrop border-b border-[var(--color-dark-border)] py-14 text-[var(--color-dark-text-primary)] md:py-20"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "reserve.hero.background", "/img/coffee-cups.jpg")}
          alt=""
          aria-hidden="true"
          className="photo-backdrop__img opacity-40"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative grid items-center gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-8">
            <p className="eyebrow">
              <span className="star-motif" aria-hidden="true" />
              <span>{t("reserve.eyebrow")}</span>
            </p>
            <h1 className="display-font text-4xl font-semibold md:text-5xl">
              {t("reserve.title")}
            </h1>
            <p className="max-w-xl text-[var(--color-dark-text-secondary)]">
              {t("reserve.lede")}
            </p>
          </div>

          <div className="hidden justify-end md:col-span-4 md:flex">
            <div className="plate-disc gsap-reserve-plate h-32 w-32 p-2">
              <div className="plate-disc__inner">
                <img
                  src={getSiteMedia(settings.media, "reserve.hero.image", "/img/hero-dining.jpg")}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Photo-Backed Reservation Workspace */}
      <section
        className="photo-backdrop py-10 text-[var(--color-dark-text-primary)] md:py-16"
        data-theme="dark"
      >
        <img
          src={getSiteMedia(settings.media, "reserve.form.background", "/img/footer-interior.jpg")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="photo-backdrop__img opacity-30"
        />
        <div className="photo-backdrop__scrim" aria-hidden="true" />

        <div className="container-4you relative overflow-x-clip">
          {!submitted ? (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <motion.form
                initial={{ x: -16, opacity: 0.92 }}
                animate={isExiting ? { x: 0, y: 8, opacity: 0 } : { x: 0, y: 0, opacity: 1 }}
                transition={{
                  duration: isExiting ? 0.18 : 0.42,
                  ease: [0.23, 1, 0.32, 1],
                }}
                ref={formRef}
                id="reserve-form"
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="flex flex-col gap-5 rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-surface)]/92 p-6 shadow-2xl backdrop-blur-md md:p-8 lg:col-span-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium text-[var(--color-dark-text-secondary)]">
                      {t("reserve.date")}
                    </span>
                    <input
                      ref={dateInputRef}
                      type="date"
                      name="date"
                      required
                      min={todayIso}
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      dir="ltr"
                      className="field-control"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium text-[var(--color-dark-text-secondary)]">
                      {t("reserve.time")}
                    </span>
                    <select
                      name="time"
                      required
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="field-control"
                    >
                      <option value="">{lang === "ar" ? "اختر الوقت" : "Choose a time"}</option>
                      {availableTimes.map((slot) => (
                        <option key={slot} value={slot}>
                          {time(slot)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {bookingReady && (
                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium text-[var(--color-dark-text-secondary)]">
                      {lang === "ar" ? "طريقة التحويل" : "Transfer method"}
                    </span>
                    <select
                      name="transfer_method"
                      required
                      value={transferMethod}
                      onChange={(event) => setTransferMethod(event.target.value)}
                      className="field-control"
                    >
                      <option value="">{lang === "ar" ? "اختر طريقة التحويل" : "Choose a transfer method"}</option>
                      {acceptedTransferMethods.map((method) => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium text-[var(--color-dark-text-secondary)]">
                      {t("reserve.guests")}
                    </span>
                    <select
                      name="party"
                      required
                      value={resParty}
                      onChange={(e) => setResParty(e.target.value)}
                      className="field-control"
                    >
                      <option value="">
                        {lang === "ar" ? "اختر العدد" : "Choose party size"}
                      </option>
                      {Array.from({ length: maxPartySize }, (_, idx) => idx + 1).map((n) => (
                        <option key={n} value={String(n)}>
                          {party(n)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium text-[var(--color-dark-text-secondary)]">
                      {t("reserve.name")}
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      placeholder={t("reserve.namePh")}
                      className="field-control"
                    />
                  </label>
                </div>

                {evidence.payerPhone && (
                  <label className="flex flex-col gap-2 text-sm" data-evidence-field="payerPhone">
                    <span className="flex items-center justify-between gap-2 font-medium text-[var(--color-dark-text-secondary)]">
                      <span>{t("reserve.payerPhone")}</span>
                      <span className="rounded-full border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-canvas)] px-2.5 py-0.5 text-xs text-[var(--color-dark-accent)]">
                        {t("reserve.adminTag")}
                      </span>
                    </span>
                    <input
                      id="res-phone"
                      type="tel"
                      name="payer_phone"
                      required={evidence.payerPhone}
                      value={payerPhone}
                      onChange={(e) => setPayerPhone(e.target.value)}
                      placeholder={t("reserve.payerPhonePh")}
                      dir="ltr"
                      className="field-control"
                    />
                    <span className="text-xs text-[var(--color-dark-text-subtle)]">
                      {t("reserve.payerPhoneHint")}
                    </span>
                  </label>
                )}

                {evidence.transferProof && (
                  <div className="flex flex-col gap-2 text-sm" data-evidence-field="transferProof">
                    <span className="flex items-center justify-between gap-2 font-medium text-[var(--color-dark-text-secondary)]">
                      <span>{t("reserve.screenshot")}</span>
                      <span className="rounded-full border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-canvas)] px-2.5 py-0.5 text-xs text-[var(--color-dark-accent)]">
                        {t("reserve.adminTag")}
                      </span>
                    </span>
                    <label className="flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--color-dark-border-strong)] bg-[var(--color-dark-canvas)]/70 p-3.5 transition-colors hover:border-[var(--color-dark-accent)]">
                      <span className="btn-4you btn-4you--outline min-h-[38px] px-4 py-1.5 text-xs">
                        {t("reserve.chooseFile")}
                      </span>
                      <span className="text-xs text-[var(--color-dark-text-secondary)]">
                        {proofFile ? proofFile.name : t("reserve.noFile")}
                      </span>
                      <input
                        ref={fileInputRef}
                        id="res-proof"
                        name="proof"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        required={evidence.transferProof}
                        onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                        className="sr-only"
                      />
                    </label>
                    <span className="text-xs text-[var(--color-dark-text-subtle)]">
                      {t("reserve.screenshotHint")}
                    </span>
                  </div>
                )}

                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-[var(--color-dark-text-secondary)]">
                    {t("reserve.notes")}
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    placeholder={t("reserve.notesPh")}
                    className="field-control min-h-[96px]"
                  />
                </label>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[var(--color-dark-danger)]">
                    {formError}
                  </p>
                )}

                {!bookingReady && (
                  <p role="status" className="rounded-xl border border-[var(--color-dark-border)] p-3 text-sm text-[var(--color-dark-text-secondary)]">
                    {lang === "ar"
                      ? "طلبات الحجز غير متاحة حاليًا. لن يتم حفظ أي بيانات حتى تفعيل الإعدادات."
                      : "Reservation requests are currently unavailable. No details will be saved until the owner enables booking settings."}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="gold"
                  className="w-full sm:w-auto"
                  disabled={isSubmitting || !bookingReady}
                >
                  {t("reserve.submit")}
                </Button>

                <p className="text-xs text-[var(--color-dark-text-subtle)]">
                  {t("reserve.formNote")}
                </p>
              </motion.form>

              <motion.aside
                initial={{ x: 16, opacity: 0.92 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.42, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-col gap-6 lg:col-span-5"
              >
                {/* Deposit Card */}
                <div className="deposit-card rounded-2xl border border-[var(--color-dark-accent)]/35 p-6 shadow-2xl md:p-7">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="display-font text-2xl font-semibold">
                        {t("reserve.depositTitle")}
                      </h2>
                      <span className="star-motif" aria-hidden="true" />
                    </div>
                    <div className="grid gap-3 border-y border-[var(--color-dark-border)] py-4 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.amount")}
                        </span>
                        <strong className="text-[var(--color-dark-accent-strong)]">
                          {bookingReady ? price(settings.deposit) : (lang === "ar" ? "غير متاح حاليًا" : "Unavailable")}
                        </strong>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.receiving")}
                        </span>
                        <div className="flex items-center gap-2">
                          {bookingReady ? (
                            <>
                              <strong dir="ltr" className="font-mono text-base">{receivingNumber}</strong>
                              <button
                                type="button"
                                onClick={handleCopyNumber}
                                className="rounded-full border border-[var(--color-dark-border-strong)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-dark-accent)] transition-colors hover:border-[var(--color-dark-accent)]"
                              >
                                {copiedNumber
                                  ? lang === "ar"
                                    ? "تم النسخ ✓"
                                    : "Copied ✓"
                                  : lang === "ar"
                                    ? "نسخ"
                                    : "Copy"}
                              </button>
                            </>
                          ) : <strong>—</strong>}
                        </div>
                      </div>
                    </div>
                    {bookingReady && (
                      <p className="text-sm text-[var(--color-dark-text-secondary)]">
                        {lang === "ar" ? "طرق التحويل المقبولة:" : "Accepted transfer methods:"}{" "}
                        {acceptedTransferMethods.join(" · ")}
                      </p>
                    )}
                    <p className="text-sm text-[var(--color-dark-text-secondary)]">
                      {bookingReady
                        ? evidence.transferProof
                          ? t("reserve.depositNote")
                          : t("reserve.depositNoteNoProof")
                        : lang === "ar"
                          ? "لم يتم تفعيل استقبال طلبات الحجز بعد."
                          : "Reservation requests have not been enabled yet."}
                    </p>
                  </div>
                </div>

                {/* Live Summary */}
                <div className="rounded-2xl border border-[var(--color-dark-border)] bg-[var(--color-dark-surface)]/92 p-6 backdrop-blur-md">
                  <h2 className="display-font text-xl font-semibold">{t("reserve.summary")}</h2>
                  {!hasSummary ? (
                    <p
                      id="summary-empty"
                      className="mt-3 text-sm text-[var(--color-dark-text-secondary)]"
                    >
                      {t("reserve.summaryEmpty")}
                    </p>
                  ) : (
                    <dl id="summary-rows" className="mt-4 flex flex-col gap-2.5 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.date")}
                        </dt>
                        <dd className="font-medium">{resDate ? formatDate(resDate) : "—"}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.time")}
                        </dt>
                        <dd className="font-medium">{resTime ? time(resTime) : "—"}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.guests")}
                        </dt>
                        <dd className="font-medium">{resParty ? party(resParty) : "—"}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[var(--color-dark-text-secondary)]">
                          {t("reserve.name")}
                        </dt>
                        <dd className="font-medium">{resName.trim() || "—"}</dd>
                      </div>
                    </dl>
                  )}
                </div>
              </motion.aside>
            </div>
          ) : (
            <motion.div
              ref={resultPanelRef}
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              tabIndex={-1}
              className="result-panel mx-auto flex max-w-3xl flex-col gap-6 rounded-2xl border border-[var(--color-dark-accent)]/40 bg-[var(--color-dark-surface)]/95 p-7 shadow-2xl backdrop-blur-md md:p-10"
            >
              <div className="flex flex-col gap-2">
                <p className="eyebrow">
                  <span className="star-motif" aria-hidden="true" />
                  <span>{t("reserve.step1")}</span>
                </p>
                <h2 className="display-font text-3xl font-semibold">{t("reserve.resultTitle")}</h2>
                <p className="text-[var(--color-dark-text-secondary)]">{t("reserve.resultBody")}</p>
              </div>

              <dl className="grid gap-3 rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-canvas)]/80 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[var(--color-dark-text-subtle)]">
                    {t("reserve.date")}
                  </dt>
                  <dd className="font-semibold">{resDate ? formatDate(resDate) : "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-dark-text-subtle)]">
                    {t("reserve.time")}
                  </dt>
                  <dd className="font-semibold">{resTime ? time(resTime) : "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-dark-text-subtle)]">
                    {t("reserve.guests")}
                  </dt>
                  <dd className="font-semibold">{resParty ? party(resParty) : "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-dark-text-subtle)]">
                    {t("reserve.name")}
                  </dt>
                  <dd className="font-semibold">{resName.trim() || "—"}</dd>
                </div>
              </dl>

              <ol className="grid gap-4 border-t border-[var(--color-dark-border)] pt-5 sm:grid-cols-3">
                <li className="rounded-xl border border-[var(--color-dark-accent)] bg-[var(--color-dark-accent)]/15 p-4">
                  <strong className="block text-sm font-semibold">{t("reserve.step1")}</strong>
                  <span className="mt-1 block text-xs text-[var(--color-dark-text-secondary)]">
                    {t("reserve.step1Body")}
                  </span>
                </li>
                <li className="rounded-xl border border-[var(--color-dark-border)] p-4">
                  <strong className="block text-sm font-semibold">{t("reserve.step2")}</strong>
                  <span className="mt-1 block text-xs text-[var(--color-dark-text-secondary)]">
                    {t("reserve.step2Body")}
                  </span>
                </li>
                <li className="rounded-xl border border-[var(--color-dark-border)] p-4">
                  <strong className="block text-sm font-semibold">{t("reserve.step3")}</strong>
                  <span className="mt-1 block text-xs text-[var(--color-dark-text-secondary)]">
                    {t("reserve.step3Body")}
                  </span>
                </li>
              </ol>

              <p className="text-xs text-[var(--color-dark-text-subtle)]">
                {t("reserve.resultNote")}
              </p>

              <div>
                <Button type="button" onClick={handleNewRequest} variant="outline">
                  {t("reserve.newRequest")}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <MapSection />
    </div>
  );
}
