import Link from "next/link";
import { ArrowUpRight, BadgePercent, Package } from "lucide-react";
import type { ProductListItem } from "@/types/product";
import { formatCategoryLabel, formatCurrency, formatPercent } from "@/lib/utils";
import { AvailabilityBadge } from "./availability-badge";
import { ProductImage } from "./product-image";
import { RatingStars } from "./rating-stars";

type ProductCardProps = {
  product: ProductListItem;
  priority?: boolean;
  catalogHref?: string;
};

export function ProductCard({
  product,
  priority = false,
  catalogHref = "/",
}: ProductCardProps) {
  return (
    <article className="group h-full">
      <Link
        href={`/products/${product.id}?from=${encodeURIComponent(catalogHref)}`}
        className="flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-black/6 bg-[var(--panel-strong)] shadow-[0_25px_65px_-42px_rgba(28,50,43,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_34px_75px_-42px_rgba(28,50,43,0.42)]"
      >
        <div className="relative overflow-hidden bg-[var(--surface-soft)]">
          <ProductImage
            src={product.thumbnail}
            alt={product.title}
            width={960}
            height={720}
            priority={priority}
            sizes="(min-width: 1536px) 22vw, (min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(23,37,32,0.16))]" />
          <div className="absolute left-4 top-4">
            <span className="rounded-full border border-white/40 bg-white/82 px-3 py-1 text-xs font-medium text-[var(--text)] backdrop-blur">
              {product.brand || formatCategoryLabel(product.category)}
            </span>
          </div>
          <div className="absolute right-4 top-4">
            <AvailabilityBadge
              status={product.availabilityStatus}
              stock={product.stock}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="space-y-2">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              {formatCategoryLabel(product.category)}
            </p>
            <h2 className="font-display text-[1.65rem] leading-tight text-[var(--text)]">
              {product.title}
            </h2>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-[var(--surface-soft)] px-3 py-1">
              <Package className="h-3.5 w-3.5 text-[var(--muted)]" />
              {product.stock} in stock
            </span>
            <RatingStars
              rating={product.rating}
              className="rounded-full border border-black/6 bg-[var(--surface-soft)] px-3 py-1"
              iconClassName="h-3.5 w-3.5"
              captionClassName="text-[var(--text)]"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-[var(--surface-soft)] px-3 py-1">
              <BadgePercent className="h-3.5 w-3.5 text-[var(--muted)]" />
              Save {formatPercent(product.discountPercentage)}
            </span>
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 border-t border-black/6 pt-5">
            <div>
              <p className="text-3xl font-semibold text-[var(--text)]">
                {formatCurrency(product.price)}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Current catalog price
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-soft)] px-3 py-1 text-sm font-medium text-[var(--text)]">
              View product
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
