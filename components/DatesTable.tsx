import { importantDates } from "@/lib/content";

export default function DatesTable() {
  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[24px] border border-white/15 bg-[var(--primary)]">
      <div className="divide-y divide-white/15 sm:hidden">
        {importantDates.map((item) => (
          <div key={item.label} className="px-4 py-4">
            <div className="text-sm font-semibold text-white">{item.label}</div>
            <div className="mt-1 text-sm font-bold text-[var(--accent-soft)]">
              {item.date}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[28rem] border-collapse text-left">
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
    </div>
  );
}
