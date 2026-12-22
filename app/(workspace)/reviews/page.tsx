import { Search, ChevronDown, Star } from "lucide-react";
import { NotifBell, DateRangeButton } from "@/components/topbar";
import { AreaChart } from "@/components/charts";
import { Avatar } from "@/components/avatar";
import { reviewStats, sparkline, buildReviews } from "@/lib/data";
import { cn } from "@/lib/utils";

const X_LABELS = ["25 Aug", "29 Aug", "2 Sept", "6 Sept", "10 Sept", "14 Sept", "18 Sept", "23 Sept"];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn("h-3.5 w-3.5", i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200")} />
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  const reviews = buildReviews();
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Reviews</h1>
        <div className="flex items-center gap-3">
          <DateRangeButton />
          <NotifBell />
        </div>
      </header>

      <section className="card p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {reviewStats.map((s) => (
            <div key={s.label}>
              <p className="text-xs text-ink-muted">{s.label}</p>
              <p className="mt-1 flex items-center gap-1 text-2xl font-semibold text-ink">
                {s.value} {s.star && <Star className="h-5 w-5 fill-amber-400 text-amber-400" />}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">{s.sub}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <AreaChart values={sparkline(31, 80, 0.05)} color="#3b82f6" labels={X_LABELS} />
        </div>
      </section>

      <section className="card mt-5 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-ink">Student reviews · 52</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input placeholder="Search reviews…" className="w-56 rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-300" />
            </div>
            <button className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50">All ratings <ChevronDown className="h-4 w-4 text-ink-muted" /></button>
          </div>
        </div>

        <div className="divide-y divide-line/70">
          {reviews.map((r, i) => (
            <article key={i} className="py-4">
              <div className="flex items-start gap-3">
                <Avatar initials={r.initials} colorKey={r.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink hover:underline">{r.name}</p>
                      <p className="text-xs text-ink-muted">Student · {r.topic}</p>
                    </div>
                    <span className="shrink-0 text-xs text-ink-faint">{r.when}</span>
                  </div>
                  <div className="mt-1.5"><Stars rating={r.rating} /></div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
