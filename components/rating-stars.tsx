import { Star } from "lucide-react";
import { formatNumber } from "@/lib/utils";

type RatingStarsProps = {
  rating: number;
  reviewCount?: number;
  className?: string;
  iconClassName?: string;
  captionClassName?: string;
  showValue?: boolean;
  showCount?: boolean;
};

const MAX_STARS = 5;

export function RatingStars({
  rating,
  reviewCount,
  className = "",
  iconClassName = "h-4 w-4",
  captionClassName = "",
  showValue = true,
  showCount = false,
}: RatingStarsProps) {
  const clampedRating = Math.max(0, Math.min(rating, MAX_STARS));
  const caption = [
    showValue ? `${formatNumber(clampedRating, 1)}/5` : null,
    showCount && typeof reviewCount === "number"
      ? `${formatNumber(reviewCount)} review${reviewCount === 1 ? "" : "s"}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        className="flex items-center gap-1"
        role="img"
        aria-label={`${formatNumber(clampedRating, 1)} out of 5 stars`}
      >
        {Array.from({ length: MAX_STARS }, (_, index) => {
          const fill = Math.max(0, Math.min(1, clampedRating - index));

          return (
            <span key={index} className={`relative inline-flex ${iconClassName}`}>
              <Star className="h-full w-full text-amber-200" strokeWidth={1.8} />
              {fill > 0 ? (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fill * 100}%` }}
                >
                  <Star
                    className="h-full w-full fill-amber-400 text-amber-400"
                    strokeWidth={1.8}
                  />
                </span>
              ) : null}
            </span>
          );
        })}
      </span>

      {caption ? (
        <span className={`text-sm text-[var(--muted)] ${captionClassName}`}>
          {caption}
        </span>
      ) : null}
    </div>
  );
}
