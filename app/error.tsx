"use client";

import Link from "next/link";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function ErrorPage({
  error,
  unstable_retry,
}: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-8 shadow-[0_30px_70px_-42px_rgba(28,50,43,0.38)]">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
          Request failed
        </p>
        <h1 className="mt-3 font-display text-4xl text-[var(--text)]">
          The explorer hit an unexpected problem.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          This route did not complete cleanly. Retry the request, or return to
          the catalog and try a narrower query.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-92"
          >
            Retry route
          </button>
          <Link
            href="/"
            className="rounded-full border border-black/8 bg-[var(--surface-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-black/14"
          >
            Back to catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
