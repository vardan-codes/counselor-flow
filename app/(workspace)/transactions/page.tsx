import { Search, ChevronDown, Landmark } from "lucide-react";
import { NotifBell, DateRangeButton } from "@/components/topbar";
import { AreaChart } from "@/components/charts";
import { Avatar } from "@/components/avatar";
import { txnStats, sparkline, buildTxns, type Txn } from "@/lib/data";
import { cn } from "@/lib/utils";

const X_LABELS = ["25 Aug", "29 Aug", "2 Sept", "6 Sept", "10 Sept", "14 Sept", "18 Sept", "23 Sept"];

const STATUS_STYLES: Record<Txn["status"], string> = {
  Success: "bg-emerald-50 text-emerald-700",
  Processing: "bg-amber-50 text-amber-700",
  Failed: "bg-rose-50 text-rose-700",
  Refunded: "bg-slate-100 text-slate-600",
  "Paid out": "bg-blue-50 text-blue-700",
};

export default function TransactionsPage() {
  const txns = buildTxns();
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Transactions</h1>
        <div className="flex items-center gap-3">
          <DateRangeButton />
          <NotifBell />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {txnStats.map((s) => (
              <div key={s.label} className={cn("rounded-xl px-1", s.highlight && "bg-amber-50/60 px-3 py-1")}>
                <p className="text-xs text-ink-muted">{s.label}</p>
                <p className="mt-1 text-2xl font-semibold text-ink">{s.value}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <AreaChart values={sparkline(17, 60, 0.3)} color="#3b82f6" labels={X_LABELS} />
          </div>
        </div>

        <section className="card p-5">
          <h2 className="mb-3 text-base font-semibold text-ink">Banks</h2>
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line px-4 py-8 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-ink-muted"><Landmark className="h-6 w-6" /></span>
            <p className="mt-3 text-sm font-semibold text-ink">No payout bank yet</p>
            <p className="mt-1 max-w-xs text-xs text-ink-muted">Link an account to withdraw connect fees. You can add up to 2.</p>
            <button className="mt-4 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Add bank</button>
          </div>
        </section>
      </div>

      <section className="card mt-5 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-ink">All transactions</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input placeholder="Search transactions…" className="w-56 rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-300" />
            </div>
            <button className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50">All <ChevronDown className="h-4 w-4 text-ink-muted" /></button>
          </div>
        </div>

        <div className="scroll-thin overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-faint">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Detail</th>
                <th className="pb-3 font-medium">Txn ID</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 text-right font-medium">Amount</th>
                <th className="pb-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {txns.map((t, i) => (
                <tr key={i} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-4 text-ink-muted">{t.date}</td>
                  <td className="py-3 pr-4 text-ink-soft">{t.type}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={t.initials} colorKey={t.detail} size="sm" />
                      <div>
                        <p className="font-semibold text-ink">{t.detail}</p>
                        <p className="text-xs text-ink-faint">{t.type === "Refund" ? "Refund" : "Connect"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-ink-muted">{t.txnId}</td>
                  <td className="py-3 pr-4 text-ink-soft">{t.method}</td>
                  <td className={cn("py-3 pr-4 text-right font-semibold", t.negative ? "text-rose-600" : "text-ink")}>{t.amount}</td>
                  <td className="py-3 text-right">
                    <span className={cn("inline-block rounded-md px-2 py-0.5 text-xs font-medium", STATUS_STYLES[t.status])}>{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
