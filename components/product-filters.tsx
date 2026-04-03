"use client";

import { Menu, RotateCcw, Search, SlidersHorizontal, Store, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useEffectEvent,
  useState,
  useTransition,
} from "react";
import { buildExplorerUrl } from "@/lib/utils";
import type { ProductCategory } from "@/types/product";

type ProductFiltersProps = {
  categories: ProductCategory[];
  query: string;
  category: string;
  resultCount: number;
  totalCount: number;
};

export function ProductFilters({
  categories,
  query,
  category,
  resultCount,
  totalCount,
}: ProductFiltersProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [draftQuery, setDraftQuery] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState(category);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const navigateWithFilters = (nextQuery: string, nextCategory: string) => {
    const href = buildExplorerUrl(
      {
        query: nextQuery,
        category: nextCategory,
        page: 1,
      },
      pathname,
    );

    startTransition(() => {
      router.replace(href, { scroll: false });
    });
  };

  useEffect(() => {
    setDraftQuery(query);
  }, [query]);

  useEffect(() => {
    setSelectedCategory(category);
  }, [category]);

  const commitSearch = useEffectEvent((nextQuery: string) => {
    navigateWithFilters(nextQuery, selectedCategory);
  });

  useEffect(() => {
    if (draftQuery.trim() === query.trim()) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      commitSearch(draftQuery);
    }, 400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [draftQuery, query, selectedCategory]);

  const handleCategoryChange = (nextCategory: string) => {
    setSelectedCategory(nextCategory);
    navigateWithFilters(draftQuery, nextCategory);
    setIsMenuOpen(false);
  };

  const resetFilters = () => {
    setDraftQuery("");
    setSelectedCategory("");
    navigateWithFilters("", "");
    setIsMenuOpen(false);
  };

  return (
    <nav
      aria-label="Catalog controls"
      className="sticky top-3 z-30 rounded-[1.5rem] border border-black/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,250,243,0.96))] p-3 shadow-[0_25px_65px_-42px_rgba(28,50,43,0.35)] backdrop-blur supports-[backdrop-filter]:bg-[rgba(255,250,243,0.82)] sm:top-4 sm:rounded-[1.8rem] sm:p-5"
      aria-busy={isPending}
    >
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-[1.1rem] border border-black/6 bg-white/72 px-3 py-2.5 transition hover:border-black/12 sm:rounded-[1.25rem] sm:px-4 sm:py-3"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--text)] text-white sm:h-11 sm:w-11">
            <Store className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-xl text-[var(--text)] sm:text-2xl">
              Market Atlas
            </span>
            <span className="hidden text-[0.68rem] uppercase tracking-[0.22em] text-[var(--muted)] sm:block">
              Catalog Search
            </span>
          </span>
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close catalog menu" : "Open catalog menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
          className="inline-flex items-center gap-2 rounded-[1.1rem] border border-black/8 bg-white/88 px-3 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-black/14 sm:hidden"
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Menu
        </button>
      </div>

      <div
        className={`transition-[max-height,opacity,margin] duration-300 sm:mt-4 sm:max-h-none sm:overflow-visible sm:opacity-100 ${
          isMenuOpen
            ? "mt-3 max-h-[24rem] opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center xl:grid-cols-[minmax(0,1fr)_auto]">
          <label className="flex min-h-12 items-center gap-2 rounded-[1.15rem] border border-black/8 bg-white/92 px-3 shadow-inner shadow-black/4 sm:min-h-14 sm:gap-3 sm:rounded-[1.35rem] sm:px-4">
            <Search className="h-4 w-4 shrink-0 text-[var(--muted)] sm:h-5 sm:w-5" />
            <input
              type="search"
              aria-label="Search catalog"
              value={draftQuery}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder="Search products, brands, or categories"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)] sm:text-base"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto] xl:min-w-[23rem]">
            <label className="flex min-h-12 items-center gap-3 rounded-[1.15rem] border border-black/8 bg-white/90 px-3 shadow-inner shadow-black/4 sm:min-h-14 sm:rounded-[1.25rem] sm:px-4">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--muted)]" />
              <select
                aria-label="Category"
                value={selectedCategory}
                onChange={(event) => handleCategoryChange(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none sm:text-base"
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[1.15rem] border border-black/8 bg-[var(--surface-soft)] px-4 text-sm font-semibold text-[var(--text)] transition hover:border-black/14 sm:min-h-14 sm:rounded-[1.25rem] sm:px-5"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-4 border-t border-black/6 pt-4">
          <p className="text-sm leading-6 text-[var(--muted)]">
            <span className="font-semibold text-[var(--text)]">
              {resultCount}
            </span>{" "}
            matching products across{" "}
            <span className="font-semibold text-[var(--text)]">
              {totalCount}
            </span>{" "}
            indexed items
            {isPending ? " • updating…" : null}
          </p>
        </div>
      </div>
    </nav>
  );
}
