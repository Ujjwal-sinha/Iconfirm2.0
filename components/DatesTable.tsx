
import { importantDates } from "@/lib/content";

export default function DatesTable() {
  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[24px] border border-white/15 bg-[var(--primary)]">
      <table className="w-full border-collapse text-left">
        <tbody>
          {importantDates.map((item) => (
            <tr
              key={item.label}
              className="border-b border-white/15 last:border-none"
            >
              <td className="px-5 py-4 text-[0.98rem] font-semibold text-white sm:px-8 sm:text-base">
                {item.label}
              </td>
              <td className="px-5 py-4 text-right text-[0.98rem] font-bold text-[var(--accent-soft)] sm:px-8 sm:text-base">
                {item.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
