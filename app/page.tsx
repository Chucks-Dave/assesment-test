import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { InfiniteProductGrid } from "@/components/infinite-product-grid";
import { ProductFilters } from "@/components/product-filters";
import {
  filterProducts,
  getCatalogProducts,
  getProductCategories,
  parseProductFilters,
  PRODUCTS_BATCH_SIZE,
} from "@/lib/products";
import {
  buildExplorerUrl,
  formatCategoryLabel,
  formatCompactNumber,
} from "@/lib/utils";
import type { ProductSearchParams } from "@/types/product";

export const metadata: Metadata = {
  title: "Market Atlas",
  description:
    "A server-rendered product explorer built with Next.js App Router, TypeScript, and cached API data.",
};

type HomePageProps = {
  searchParams: Promise<ProductSearchParams>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const [rawSearchParams, products, categories] = await Promise.all([
    searchParams,
    getCatalogProducts(),
    getProductCategories(),
  ]);

  const filters = parseProductFilters(
    rawSearchParams,
    categories.map((category) => category.slug),
  );

  const filteredProducts = filterProducts(products, filters);
  const activeCategory = categories.find(
    (category) => category.slug === filters.category,
  );
  const initialVisibleCount = Math.min(
    filteredProducts.length,
    Math.max(1, filters.page) * PRODUCTS_BATCH_SIZE,
  );
  const catalogHref = buildExplorerUrl(filters);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-18 pt-6 sm:px-8 sm:pt-8 lg:px-12">
      <section className="space-y-6">
        <ProductFilters
          categories={categories}
          query={filters.query}
          category={filters.category}
          resultCount={filteredProducts.length}
          totalCount={products.length}
        />

        {filteredProducts.length > 0 ? (
          <>
            <div className="flex flex-col gap-3 rounded-[1.4rem] border border-black/6 bg-[var(--panel-strong)] px-4 py-4 shadow-[0_20px_50px_-32px_rgba(28,50,43,0.35)] sm:flex-row sm:items-end sm:justify-between sm:rounded-[1.75rem] sm:px-5 sm:py-5">
              <div className="space-y-1">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                  Catalog results
                </p>
                <p className="text-sm leading-6 text-[var(--muted)]">
                  {filters.query ? (
                    <>
                      Search matches for{" "}
                      <span className="font-semibold text-[var(--text)]">
                        &ldquo;{filters.query}&rdquo;
                      </span>
                    </>
                  ) : (
                    "Browsing the full catalog"
                  )}
                  {activeCategory ? (
                    <>
                      {" "}
                      in{" "}
                      <span className="font-semibold text-[var(--text)]">
                        {formatCategoryLabel(activeCategory.slug)}
                      </span>
                    </>
                  ) : null}
                  .
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-[var(--muted)]">
                <span className="rounded-full border border-black/6 bg-[var(--surface-soft)] px-4 py-2">
                  {formatCompactNumber(filteredProducts.length)} products
                </span>
               
              </div>
            </div>

            <InfiniteProductGrid
              key={`${filters.query}:${filters.category}:${filters.page}`}
              products={filteredProducts}
              initialVisibleCount={initialVisibleCount}
              catalogHref={catalogHref}
            />
          </>
        ) : (
          <EmptyState
            query={filters.query}
            categoryLabel={activeCategory?.name}
          />
        )}
      </section>
    </main>
  );
}
