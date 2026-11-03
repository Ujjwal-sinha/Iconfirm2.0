import { importantDates } from "@/lib/content";

export default function DatesTable() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/20 bg-[var(--primary)] shadow-[0_24px_60px_rgba(7,42,64,0.25)]">
      <table className="w-full border-collapse text-left">
        <tbody>
          {importantDates.map((item) => (
            <tr key={item.label} className="border-b border-white/15 last:border-none">
              <td className="px-5 py-4 text-sm font-semibold text-white sm:px-8 sm:text-base">
                {item.label}
              </td>
              <td className="px-5 py-4 text-right text-sm font-bold text-[var(--accent-soft)] sm:px-8 sm:text-base">
                {item.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
