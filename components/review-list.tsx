import { Quote } from "lucide-react";
import type { ProductReview } from "@/types/product";
import { RatingStars } from "./rating-stars";

type ReviewListProps = {
  reviews: ProductReview[];
};

export function ReviewList({ reviews }: ReviewListProps) {
  return (
    <article className="rounded-[1.55rem] border border-black/6 bg-[var(--panel-strong)] p-4 shadow-[0_28px_70px_-44px_rgba(28,50,43,0.38)] sm:rounded-[2rem] sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[var(--text)]">
            <Quote className="h-4 w-4" />
          </span>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
            Review Snapshot
          </p>
          <h2 className="mt-2 font-display text-2xl text-[var(--text)] sm:text-3xl">
            Recent customer notes.
          </h2>
        </div>
        <p className="text-sm text-[var(--muted)]">
          {reviews.length} review{reviews.length === 1 ? "" : "s"} loaded
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        {reviews.map((review) => (
          <article
            key={`${review.reviewerEmail}-${review.date}`}
            className="rounded-[1.15rem] border border-black/6 bg-[var(--panel)] p-4 sm:rounded-[1.5rem] sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {review.reviewerName}
                </h3>
                <p className="truncate text-sm text-[var(--muted)]">
                  {review.reviewerEmail}
                </p>
              </div>
              <RatingStars
                rating={review.rating}
                className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5"
                iconClassName="h-3.5 w-3.5"
                captionClassName="font-semibold text-[var(--text)]"
              />
            </div>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              {review.comment}
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              {new Date(review.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </article>
        ))}
      </div>
    </article>
  );
}
