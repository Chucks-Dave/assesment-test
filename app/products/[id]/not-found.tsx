import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section className="mx-auto mt-8 flex w-full max-w-3xl flex-1 items-center justify-center">
      <div className="w-full rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-8 shadow-[0_30px_70px_-42px_rgba(28,50,43,0.38)]">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
          Product missing
        </p>
        <h1 className="mt-3 font-display text-4xl text-[var(--text)]">
          This product could not be found.
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          Try returning to the catalog and selecting a different item from the
          current page of results.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-92"
        >
          Back to catalog
        </Link>
      </div>
    </section>
  );
}
