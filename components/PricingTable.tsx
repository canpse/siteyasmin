import type { PricingRow } from "@/lib/content";
import { getLocalizedText } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";

type PricingTableProps = {
  locale: Locale;
  rows: PricingRow[];
};

export default function PricingTable({ locale, rows }: PricingTableProps) {
  const copy = getDictionary(locale);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#d8cebf] bg-white">
      <table className="w-full border-collapse text-left">
        <thead className="bg-[#efe8dd]">
          <tr>
            <th className="px-4 py-3 text-sm font-semibold text-[#2a2d2a]">
              {copy.commissions.pricing}
            </th>
            <th className="px-4 py-3 text-sm font-semibold text-[#2a2d2a]">Base</th>
            <th className="px-4 py-3 text-sm font-semibold text-[#2a2d2a]">
              {copy.commissions.notes}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-[#e4dbce]" key={row.id}>
              <td className="px-4 py-3 text-sm font-medium text-[#202422]">
                {getLocalizedText(row.name, locale)}
              </td>
              <td className="px-4 py-3 text-sm text-[#2d312f]">{row.basePrice}</td>
              <td className="px-4 py-3 text-sm text-[#4e524f]">
                {getLocalizedText(row.notes, locale)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
