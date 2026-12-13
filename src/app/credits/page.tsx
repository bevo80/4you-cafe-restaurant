import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Photo & Asset Credits | 4YOU",
};

export default function CreditsPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-4you max-w-3xl space-y-6">
        <p className="eyebrow">
          <span className="star-motif" aria-hidden="true" />
          <span>Prototype Provenance</span>
        </p>
        <h1 className="display-font text-3xl font-semibold md:text-4xl">
          Photo, Font &amp; Menu Credits
        </h1>
        <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          <p>
            <strong className="text-[var(--color-text-primary)]">Menu data:</strong> Captured from
            the owner-designated source (<code>4you-cafe-restaurant.vercel.app</code>) on
            2026-12-11 (20 categories, 183 items, EGP prices). Item descriptions were not present in
            the source and none were invented.
          </p>
          <p>
            <strong className="text-[var(--color-text-primary)]">Prototype photography:</strong>{" "}
            Category-level Unsplash stock placeholders stored locally under <code>/img/</code>.
            Licensing must be manually re-verified and replaced with final owned photography before
            production launch.
          </p>
          <p>
            <strong className="text-[var(--color-text-primary)]">Typography:</strong> Amiri,
            Cormorant Garamond, IBM Plex Sans Arabic, and Manrope loaded via{" "}
            <code>next/font/google</code>.
          </p>
        </div>
        <Link href="/" className="btn-4you btn-4you--outline">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
