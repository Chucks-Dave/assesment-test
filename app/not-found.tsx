import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-8 shadow-[0_30px_70px_-42px_rgba(28,50,43,0.38)]">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
          Not found
        </p>
        <h1 className="mt-3 font-display text-4xl text-[var(--text)]">
          That route does not map to a product.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          The product may not exist, or the link may no longer be valid.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-92"
        >
          Return to the catalog
        </Link>
      </section>
    </main>
  );
}
