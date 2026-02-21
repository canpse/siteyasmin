import { getStatusLabel, type CommissionStatus, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type CommissionStatusBadgeProps = {
  status: CommissionStatus;
  locale: Locale;
};

const statusStyles: Record<CommissionStatus, string> = {
  open: "border-[#2c9d87] bg-[#ddf4ec] text-[#145a4f]",
  waitlist: "border-[#e7b35d] bg-[#fff1d8] text-[#6a4f1e]",
  closed: "border-[#d08f8a] bg-[#f8e1df] text-[#6b2a25]",
};

export default function CommissionStatusBadge({
  status,
  locale,
}: CommissionStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold",
        statusStyles[status]
      )}
    >
      {getStatusLabel(status, locale)}
    </span>
  );
}
