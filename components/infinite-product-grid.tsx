"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useTransition,
} from "react";
import { PRODUCTS_BATCH_SIZE } from "@/lib/products";
import { formatCompactNumber } from "@/lib/utils";
import type { ProductListItem } from "@/types/product";
import { ProductCard } from "./product-card";

type InfiniteProductGridProps = {
  products: ProductListItem[];
  initialVisibleCount: number;
  catalogHref?: string;
};

export function InfiniteProductGrid({
  products,
  initialVisibleCount,
  catalogHref = "/",
}: InfiniteProductGridProps) {
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const [isPending, startTransition] = useTransition();
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const hasMore = visibleCount < products.length;
  const visibleProducts = products.slice(0, visibleCount);
  const remainingCount = Math.max(products.length - visibleCount, 0);

  const loadMoreFromObserver = useEffectEvent(() => {
    if (!hasMore || isPending) {
      return;
    }

    startTransition(() => {
      setVisibleCount((currentCount) =>
        Math.min(currentCount + PRODUCTS_BATCH_SIZE, products.length),
      );
    });
  });

  const handleLoadMore = () => {
    if (!hasMore || isPending) {
      return;
    }

    startTransition(() => {
      setVisibleCount((currentCount) =>
        Math.min(currentCount + PRODUCTS_BATCH_SIZE, products.length),
      );
    });
  };

  useEffect(() => {
    if (!hasMore || typeof IntersectionObserver === "undefined") {
      return;
    }

    const node = sentinelRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting) {
          return;
        }

        observer.unobserve(node);
        loadMoreFromObserver();
      },
      {
        rootMargin: "720px 0px",
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, visibleCount]);

  return (
    <section className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            catalogHref={catalogHref}
          />
        ))}
      </div>

      {hasMore ? (
        <div className="rounded-[1.75rem] border border-dashed border-black/10 bg-[var(--panel-strong)] px-5 py-6 shadow-[0_24px_60px_-38px_rgba(28,50,43,0.28)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Infinite listing
              </p>
              <p className="text-sm leading-6 text-[var(--muted)]">
                Showing {formatCompactNumber(visibleCount)} of{" "}
                {formatCompactNumber(products.length)} products. More items load
                automatically as the end of the grid comes into view.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadMore}
              className="rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-65"
              disabled={isPending}
            >
              {isPending
                ? "Loading more..."
                : `Load ${formatCompactNumber(
                    Math.min(PRODUCTS_BATCH_SIZE, remainingCount),
                  )} more`}
            </button>
          </div>
          <div ref={sentinelRef} className="h-2 w-full" aria-hidden="true" />
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-black/6 bg-[var(--panel-strong)] px-5 py-5 text-sm text-[var(--muted)] shadow-[0_24px_60px_-38px_rgba(28,50,43,0.24)]">
          All {formatCompactNumber(products.length)} products in this result set
          are now visible.
        </div>
      )}
    </section>
  );
}
