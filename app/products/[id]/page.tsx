import {
  ArrowLeft,
  BadgeDollarSign,
  Boxes,
  Hash,
  Package2,
  Ruler,
  Scale,
  ShieldCheck,
  Star,
  Store,
  Tag,
  Truck,
  Undo2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AvailabilityBadge } from "@/components/availability-badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductImage } from "@/components/product-image";
import { RatingStars } from "@/components/rating-stars";
import { ReviewList } from "@/components/review-list";
import { ApiError } from "@/lib/dummyjson";
import { getProductById, parseProductId } from "@/lib/products";
import {
  formatCategoryLabel,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "@/lib/utils";
import type { ProductSearchParams } from "@/types/product";

type ProductPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<ProductSearchParams>;
};

function resolveReturnHref(value: string | string[] | undefined) {
  const href = Array.isArray(value) ? value[0] : value;

  if (!href || !href.startsWith("/") || href.startsWith("//")) {
    return "/";
  }

  return href;
}

async function resolveProduct(idValue: string) {
  const productId = parseProductId(idValue);

  if (!productId) {
    notFound();
  }

  try {
    return await getProductById(productId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await resolveProduct(id);
  const image = product.thumbnail || product.images[0];

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: image
        ? [
            {
              url: image,
              alt: product.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const [{ id }, rawSearchParams] = await Promise.all([params, searchParams]);
  const product = await resolveProduct(id);
  const backHref = resolveReturnHref(rawSearchParams.from);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-18 pt-6 sm:px-8 sm:pt-8 lg:px-12">
      <div className="rounded-[1.35rem] border border-black/6 bg-[var(--panel-strong)] p-4 shadow-[0_25px_60px_-38px_rgba(28,50,43,0.38)] sm:rounded-[1.75rem] sm:p-6">
        <div className="flex flex-col gap-4">
          <Link
            href={backHref}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-black/8 bg-white/82 px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-black/14"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to results
          </Link>

          <Breadcrumbs
            items={[
              { label: "Catalog", href: backHref },
              {
                label: formatCategoryLabel(product.category),
                href: `/?category=${product.category}`,
              },
              { label: product.title },
            ]}
          />
        </div>
      </div>

      <section className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:gap-6">
        <article className="overflow-hidden rounded-[1.55rem] border border-black/6 bg-[var(--panel-strong)] p-3 shadow-[0_30px_80px_-44px_rgba(28,50,43,0.4)] sm:rounded-[2rem] sm:p-6">
          <div className="aspect-[4/3] overflow-hidden rounded-[1.15rem] bg-[var(--surface-soft)] sm:rounded-[1.6rem]">
            <ProductImage
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              width={1200}
              height={900}
              priority
              sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 48vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {product.images.slice(1, 4).map((image, index) => (
                <div
                  key={image}
                  className="overflow-hidden rounded-[1rem] border border-black/6 bg-[var(--surface-soft)] sm:rounded-[1.2rem]"
                >
                  <ProductImage
                    src={image}
                    alt={`${product.title} alternate view ${index + 2}`}
                    width={640}
                    height={480}
                    sizes="(min-width: 640px) 30vw, 100vw"
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
              ))}
            </div>
          ) : null}
        </article>

        <article className="rounded-[1.55rem] border border-black/6 bg-[var(--panel-strong)] p-4 shadow-[0_30px_80px_-44px_rgba(28,50,43,0.4)] sm:rounded-[2rem] sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-3">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                {formatCategoryLabel(product.category)}
              </p>
              <h1 className="font-display text-3xl leading-none text-[var(--text)] sm:text-4xl lg:text-[3.25rem]">
                {product.title}
              </h1>
            </div>
            <AvailabilityBadge
              status={product.availabilityStatus}
              stock={product.stock}
            />
          </div>

          <p className="mt-5 text-base leading-7 text-[var(--muted)]">
            {product.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.2rem] bg-[var(--surface-soft)] p-4 sm:rounded-[1.5rem] sm:p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/72 text-[var(--text)]">
                <BadgeDollarSign className="h-5 w-5" />
              </span>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Price
              </p>
              <p className="mt-3 text-3xl font-semibold text-[var(--text)] sm:text-4xl">
                {formatCurrency(product.price)}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Discount currently at {formatPercent(product.discountPercentage)}
              </p>
            </div>
            <div className="rounded-[1.2rem] bg-[var(--surface-soft)] p-4 sm:rounded-[1.5rem] sm:p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/72 text-[var(--text)]">
                <Star className="h-5 w-5" />
              </span>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Rating
              </p>
              <p className="mt-3 text-3xl font-semibold text-[var(--text)] sm:text-4xl">
                {formatNumber(product.rating, 1)}
              </p>
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviews.length}
                className="mt-3"
                iconClassName="h-5 w-5"
                showCount
              />
              <p className="mt-2 text-sm text-[var(--muted)]">
                Based on {formatNumber(product.reviews.length)} review
                {product.reviews.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <Store className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Brand
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {product.brand || "Independent label"}
              </dd>
            </div>
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <Boxes className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Stock
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.stock)} units ready
              </dd>
            </div>
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <Truck className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Shipping
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {product.shippingInformation}
              </dd>
            </div>
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <ShieldCheck className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Warranty
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {product.warrantyInformation}
              </dd>
            </div>
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <Undo2 className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Return Policy
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {product.returnPolicy}
              </dd>
            </div>
            <div className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.4rem]">
              <Package2 className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Minimum Order
              </dt>
              <dd className="mt-2 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.minimumOrderQuantity)} units
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-6">
        <article className="rounded-[1.55rem] border border-black/6 bg-[var(--panel-strong)] p-4 shadow-[0_28px_70px_-44px_rgba(28,50,43,0.38)] sm:rounded-[2rem] sm:p-8">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
            Product Facts
          </p>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <Hash className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">SKU</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {product.sku}
              </dd>
            </div>
            <div>
              <Scale className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">Weight</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.weight)} oz
              </dd>
            </div>
            <div>
              <Ruler className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">Width</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.dimensions.width, 2)} cm
              </dd>
            </div>
            <div>
              <Ruler className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">Height</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.dimensions.height, 2)} cm
              </dd>
            </div>
            <div>
              <Ruler className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">Depth</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {formatNumber(product.dimensions.depth, 2)} cm
              </dd>
            </div>
            <div>
              <Tag className="h-5 w-5 text-[var(--muted)]" />
              <dt className="text-sm text-[var(--muted)]">Category</dt>
              <dd className="mt-1 text-lg font-medium text-[var(--text)]">
                {formatCategoryLabel(product.category)}
              </dd>
            </div>
          </dl>

          {product.tags.length > 0 ? (
            <div className="mt-8">
              <p className="text-sm text-[var(--muted)]">Tags</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-[var(--surface-soft)] px-3 py-1 text-sm text-[var(--text)]"
                  >
                    <Tag className="h-3.5 w-3.5" />
                    {formatCategoryLabel(tag)}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </article>

        <ReviewList reviews={product.reviews} />
      </section>
    </main>
  );
}
