import Link from "next/link";
import { Search, ChevronDown, MessageSquare, MoreVertical } from "lucide-react";
import { NotifBell, DateRangeButton } from "@/components/topbar";
import { AreaChart } from "@/components/charts";
import {
  meetStats,
  sparkline,
  ongoingMeet,
  upcomingMeets,
  buildMeetHistory,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const X_LABELS = ["25 Aug", "29 Aug", "2 Sept", "6 Sept", "10 Sept", "14 Sept", "18 Sept", "23 Sept"];

function KindBadge({ kind }: { kind: "Student" | "Parent" }) {
  return (
    <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium", kind === "Student" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700")}>
      {kind}
    </span>
  );
}

export default function CallsPage() {
  const history = buildMeetHistory();
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Meet</h1>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input placeholder="Search people…" className="w-48 rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-300" />
          </div>
          <DateRangeButton />
          <div className="relative">
            <select className="appearance-none rounded-xl border border-line bg-white py-2 pl-3.5 pr-8 text-sm font-medium outline-none">
              <option>All</option><option>Ongoing</option><option>Upcoming</option><option>Completed</option><option>Missed</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          </div>
          <NotifBell />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {meetStats.map((s) => (
              <div key={s.label}>
                <p className="text-xs text-ink-muted">{s.label}</p>
                <p className="mt-1 text-2xl font-semibold text-ink">{s.value}</p>
                <p className="mt-0.5 text-xs font-medium text-emerald-600">{s.delta}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <AreaChart values={sparkline(9, 60, 0.4)} color="#3b82f6" labels={X_LABELS} />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <section className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">Ongoing</h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs font-medium text-ink-muted">{ongoingMeet.time}</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">{ongoingMeet.student.name} <KindBadge kind={ongoingMeet.student.kind} /></p>
                <p className="text-xs font-medium text-rose-600">{ongoingMeet.note}</p>
              </div>
              <button className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700">Join now</button>
              <button className="text-ink-faint hover:text-ink"><MessageSquare className="h-4 w-4" /></button>
              <button className="text-ink-faint hover:text-ink"><MoreVertical className="h-4 w-4" /></button>
            </div>
          </section>

          <section className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">Upcoming</h2>
              <span className="text-xs text-ink-faint">{upcomingMeets.length}</span>
            </div>
            <ul className="divide-y divide-line/70">
              {upcomingMeets.slice(0, 3).map((m, i) => (
                <li key={i} className="flex items-center gap-3 py-2.5">
                  <span className="w-14 shrink-0 text-xs font-medium text-ink-muted">{m.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-semibold text-ink">{m.student.name} <KindBadge kind={m.student.kind} /></p>
                    <p className="text-xs text-ink-muted">{m.duration} · {m.note}</p>
                  </div>
                  <button className="rounded-full border border-line-strong px-3 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50">Join</button>
                  <button className="text-ink-faint hover:text-ink"><MessageSquare className="h-4 w-4" /></button>
                  <button className="text-ink-faint hover:text-ink"><MoreVertical className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="card mt-5 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">History</h2>
          <span className="text-xs text-ink-faint">199</span>
        </div>
        <div className="divide-y divide-line/70">
          {history.map((group) => (
            <div key={group.label} className="py-2">
              <p className="py-2 text-xs font-medium text-ink-muted">{group.label}</p>
              <ul>
                {group.items.map((m, i) => (
                  <li key={i} className="flex items-center gap-4 py-2.5">
                    <span className="w-16 shrink-0 text-xs font-medium text-ink-muted">{m.time}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-semibold text-ink">{m.student.name} <KindBadge kind={m.student.kind} /></p>
                      <p className="text-xs text-ink-muted">{m.duration}{m.note ? ` · ${m.note}` : ""}</p>
                    </div>
                    <Link href={`/chats?id=${m.student.id}`} className="grid h-8 w-8 place-items-center rounded-full text-ink-faint hover:bg-slate-100 hover:text-ink">
                      <MessageSquare className="h-4 w-4" />
                    </Link>
                    <span className={cn("w-16 text-right text-sm font-medium", m.status === "missed" ? "text-rose-600" : "text-ink-muted")}>
                      {m.status === "missed" ? "Missed" : "Done"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
