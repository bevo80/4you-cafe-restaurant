"use client";

import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { ReservationRequest, ReservationStatus } from "@/types/domain";

type ReservationRecord = ReservationRequest & {
  depositStatus: "pending" | "verified" | "rejected";
  hasEvidence: boolean;
  internalNote: string;
  transferMethod: string;
};

async function requestJson(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Request failed.");
  }
  return result;
}

export function ReservationInbox() {
  const { lang, date, time, party } = useLanguage();
  const [filter, setFilter] = useState<"all" | ReservationStatus>("pending_verification");
  const [requests, setRequests] = useState<ReservationRecord[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const isArabic = lang === "ar";

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = filter === "all" ? "" : `?status=${filter}`;
      const result = (await requestJson(`/api/admin/reservations${query}`)) as ReservationRecord[];
      setRequests(result);
      setNotes(Object.fromEntries(result.map((request) => [request.id, request.internalNote || ""])));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const updateReservation = async (
    request: ReservationRecord,
    change: { status?: "confirmed" | "rejected"; depositStatus?: "verified" | "rejected"; internalNote?: string }
  ) => {
    setBusyId(request.id);
    setError("");
    setStatusMessage("");
    try {
      await requestJson(`/api/admin/reservations/${request.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(change),
      });
      setStatusMessage(isArabic ? "تم تحديث طلب الحجز." : "Reservation updated.");
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusyId("");
    }
  };

  const confirmReservation = (request: ReservationRecord) => {
    const confirmed = window.confirm(
      isArabic
        ? "تأكيد هذا الحجز بعد مراجعة التحويل؟"
        : "Confirm this reservation after verifying the transfer?"
    );
    if (confirmed) void updateReservation(request, { status: "confirmed" });
  };

  const rejectReservation = (request: ReservationRecord) => {
    const confirmed = window.confirm(
      isArabic ? "رفض طلب الحجز؟" : "Reject this reservation request?"
    );
    if (confirmed) void updateReservation(request, { status: "rejected" });
  };

  const statusLabel = (status: ReservationStatus) => {
    if (status === "confirmed") return isArabic ? "مؤكد" : "Confirmed";
    if (status === "rejected") return isArabic ? "مرفوض" : "Rejected";
    return isArabic ? "بانتظار المراجعة" : "Pending review";
  };

  const depositLabel = (status: ReservationRecord["depositStatus"]) => {
    if (status === "verified") return isArabic ? "تم التحقق" : "Verified";
    if (status === "rejected") return isArabic ? "مرفوض" : "Rejected";
    return isArabic ? "بانتظار التحقق" : "Not verified";
  };

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="display-font text-2xl font-semibold">
            {isArabic ? "طلبات الحجز" : "Reservation requests"}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            {isArabic
              ? "كل طلب جديد يبقى معلقًا حتى مراجعة التحويل والتأكيد يدويًا."
              : "New requests remain pending until the transfer is reviewed and manually confirmed."}
          </p>
        </div>
        <label className="flex flex-col gap-1 text-sm">
          <span>{isArabic ? "الحالة" : "Status"}</span>
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as typeof filter)}
            className="field-control min-h-11"
          >
            <option value="pending_verification">{isArabic ? "بانتظار المراجعة" : "Pending review"}</option>
            <option value="confirmed">{isArabic ? "مؤكد" : "Confirmed"}</option>
            <option value="rejected">{isArabic ? "مرفوض" : "Rejected"}</option>
            <option value="all">{isArabic ? "كل الطلبات" : "All requests"}</option>
          </select>
        </label>
      </header>

      {error && <p role="alert" className="rounded-xl border border-[var(--color-danger)]/40 p-3 text-sm text-[var(--color-danger)]">{error}</p>}
      {statusMessage && <p role="status" aria-live="polite" className="rounded-xl border border-[var(--color-border)] p-3 text-sm">{statusMessage}</p>}
      {loading && <p className="text-sm text-[var(--color-text-secondary)]">{isArabic ? "جارٍ تحميل الطلبات…" : "Loading requests…"}</p>}
      {!loading && requests.length === 0 && <p className="rounded-xl border border-dashed border-[var(--color-border-strong)] p-6 text-center text-sm text-[var(--color-text-secondary)]">{isArabic ? "لا توجد طلبات في هذه الحالة." : "No requests in this status."}</p>}

      <div className="flex flex-col gap-4">
        {requests.map((request) => {
          const isPending = request.status === "pending_verification";
          return (
            <article key={request.id} className="flex flex-col gap-4 rounded-xl border border-[var(--color-border)] p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{request.name}</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]" dir="ltr">{request.id}</p>
                </div>
                <span className="rounded-full border border-[var(--color-border-strong)] px-3 py-1 text-xs font-semibold">{statusLabel(request.status)}</span>
              </div>

              <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "التاريخ" : "Date"}</dt><dd className="mt-1 font-medium">{date(request.date)}</dd></div>
                <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "الوقت" : "Time"}</dt><dd className="mt-1 font-medium">{time(request.time)}</dd></div>
                <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "الضيوف" : "Guests"}</dt><dd className="mt-1 font-medium">{party(request.party)}</dd></div>
                <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "التأمين" : "Deposit"}</dt><dd className="mt-1 font-medium">{request.deposit} EGP · {depositLabel(request.depositStatus)}</dd></div>
                <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "طريقة التحويل" : "Transfer method"}</dt><dd className="mt-1 font-medium">{request.transferMethod}</dd></div>
                {request.evidenceEnabled.payerPhone && <div><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "هاتف الدافع" : "Payer phone"}</dt><dd className="mt-1 font-medium" dir="ltr">{request.payerPhone}</dd></div>}
                {request.notes && <div className="sm:col-span-2"><dt className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "ملاحظات الضيف" : "Guest notes"}</dt><dd className="mt-1 whitespace-pre-wrap">{request.notes}</dd></div>}
              </dl>

              {request.evidenceEnabled.transferProof && (
                <div>
                  {request.hasEvidence ? (
                    <a
                      className="btn-4you btn-4you--outline min-h-11"
                      href={`/api/admin/reservations/${request.id}/evidence`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {isArabic ? "فتح إثبات التحويل" : "Open transfer evidence"}
                    </a>
                  ) : <p className="text-sm text-[var(--color-danger)]">{isArabic ? "إثبات التحويل غير موجود." : "Transfer evidence is missing."}</p>}
                </div>
              )}

              <label className="flex flex-col gap-2 text-sm">
                <span>{isArabic ? "ملاحظة داخلية" : "Private internal note"}</span>
                <textarea
                  rows={2}
                  maxLength={2000}
                  value={notes[request.id] ?? ""}
                  onChange={(event) => setNotes((current) => ({ ...current, [request.id]: event.target.value }))}
                  className="field-control min-h-20"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!isPending || busyId === request.id || request.depositStatus === "verified"}
                  onClick={() => void updateReservation(request, { depositStatus: "verified" })}
                  className="btn-4you btn-4you--outline min-h-11"
                >
                  {isArabic ? "تم التحقق من التحويل" : "Mark transfer verified"}
                </button>
                <button
                  type="button"
                  disabled={!isPending || busyId === request.id || request.depositStatus === "rejected"}
                  onClick={() => void updateReservation(request, { depositStatus: "rejected" })}
                  className="btn-4you btn-4you--outline min-h-11"
                >
                  {isArabic ? "رفض التحويل" : "Reject transfer"}
                </button>
                <button
                  type="button"
                  disabled={!isPending || busyId === request.id || request.depositStatus !== "verified"}
                  onClick={() => confirmReservation(request)}
                  className="btn-4you btn-4you--gold min-h-11"
                >
                  {isArabic ? "تأكيد الحجز" : "Confirm reservation"}
                </button>
                <button
                  type="button"
                  disabled={!isPending || busyId === request.id}
                  onClick={() => rejectReservation(request)}
                  className="btn-4you btn-4you--outline min-h-11"
                >
                  {isArabic ? "رفض الطلب" : "Reject request"}
                </button>
                <button
                  type="button"
                  disabled={busyId === request.id}
                  onClick={() => void updateReservation(request, { internalNote: notes[request.id] ?? "" })}
                  className="btn-4you btn-4you--outline min-h-11"
                >
                  {isArabic ? "حفظ الملاحظة" : "Save note"}
                </button>
              </div>

              {request.reviewedAt && (
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {isArabic ? "آخر مراجعة" : "Last reviewed"}: {new Date(request.reviewedAt).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB")} · {request.reviewedBy}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
