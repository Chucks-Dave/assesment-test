import Link from "next/link";

type EmptyStateProps = {
  query: string;
  categoryLabel?: string;
};

export function EmptyState({ query, categoryLabel }: EmptyStateProps) {
  return (
    <section className="rounded-[2rem] border border-dashed border-black/10 bg-[var(--panel-strong)] px-6 py-12 text-center shadow-[0_24px_60px_-38px_rgba(28,50,43,0.32)] sm:px-10">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
        No results
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--text)]">
        No products matched the current explorer state.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
        {query ? (
          <>
            Nothing matched <span className="font-semibold">{query}</span>
            {categoryLabel ? ` in ${categoryLabel}` : ""}. Try a broader search,
            or clear the active filters.
          </>
        ) : categoryLabel ? (
          <>No products are available in {categoryLabel} right now.</>
        ) : (
          "Try adjusting the active filters or return to the full catalog."
        )}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-92"
      >
        Clear filters
      </Link>
    </section>
  );
}
