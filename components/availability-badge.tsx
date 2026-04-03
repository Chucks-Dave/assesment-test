import { Check, CircleOff, TriangleAlert } from "lucide-react";

type AvailabilityBadgeProps = {
  status?: string;
  stock: number;
};

export function AvailabilityBadge({
  status,
  stock,
}: AvailabilityBadgeProps) {
  const label = status || (stock > 0 ? "In Stock" : "Unavailable");
  let StatusIcon = Check;

  let classes =
    "bg-[var(--mint)] text-[var(--mint-strong)] border-[color:rgba(42,88,73,0.12)]";

  if (stock === 0 || /out|unavailable/i.test(label)) {
    classes =
      "bg-[var(--danger)] text-[var(--danger-strong)] border-[color:rgba(137,45,22,0.12)]";
    StatusIcon = CircleOff;
  } else if (stock < 10 || /low/i.test(label)) {
    classes =
      "bg-[var(--warning)] text-[var(--warning-strong)] border-[color:rgba(124,93,6,0.12)]";
    StatusIcon = TriangleAlert;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold ${classes}`}
    >
      <StatusIcon className="h-3.5 w-3.5" strokeWidth={2} />
      {label}
    </span>
  );
}
