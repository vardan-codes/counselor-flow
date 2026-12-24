import { Search, ChevronDown, ThumbsUp, HelpCircle, MessageSquare, Bookmark, MoreHorizontal } from "lucide-react";
import { NotifBell } from "@/components/topbar";
import { Avatar } from "@/components/avatar";
import { posts, forYou, trending } from "@/lib/data";

export default function CommunityPage() {
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Community</h1>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input placeholder="Search posts…" className="w-52 rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-300" />
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50">
            Recent <ChevronDown className="h-4 w-4 text-ink-muted" />
          </button>
          <NotifBell />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="flex flex-col gap-5 xl:col-span-2">
          {/* Composer */}
          <section className="card p-4">
            <textarea
              placeholder="Write your message…"
              rows={2}
              className="w-full resize-none rounded-xl border border-line bg-slate-50 p-3 text-sm outline-none focus:border-brand-300 focus:bg-white"
            />
            <div className="mt-3 flex justify-end gap-2">
              <button className="rounded-full px-4 py-2 text-sm font-medium text-ink-muted hover:bg-slate-100">Cancel</button>
              <button className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Post</button>
            </div>
          </section>

          {/* Feed */}
          {posts.map((p, i) => (
            <article key={i} className="card p-5">
              <div className="flex items-start gap-3">
                <Avatar initials={p.initials} colorKey={p.author} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{p.author}</span>
                    <span className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-700">Counselor</span>
                  </div>
                  <p className="text-xs text-ink-muted">{p.when} · {p.topic}</p>
                </div>
                <div className="flex items-center gap-1 text-ink-muted">
                  <button className="rounded-md px-2 py-1 text-sm font-medium text-brand-600 hover:bg-brand-50">Follow</button>
                  <button aria-label="Save" className="grid h-8 w-8 place-items-center rounded-md hover:bg-slate-100"><Bookmark className="h-4 w-4" /></button>
                  <button aria-label="More" className="grid h-8 w-8 place-items-center rounded-md hover:bg-slate-100"><MoreHorizontal className="h-4 w-4" /></button>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>

              {p.image && (
                <div className="mt-3 flex h-56 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-100 via-teal-100 to-sky-100 text-sm text-teal-700/70">
                  University campus
                </div>
              )}

              <div className="mt-4 flex items-center gap-6 text-sm text-ink-muted">
                <button className="flex items-center gap-1.5 hover:text-ink"><ThumbsUp className="h-4 w-4" /> {p.likes}</button>
                <button className="flex items-center gap-1.5 hover:text-ink"><HelpCircle className="h-4 w-4" /> {p.questions}</button>
                <button className="flex items-center gap-1.5 hover:text-ink"><MessageSquare className="h-4 w-4" /> {p.comments}</button>
              </div>
            </article>
          ))}
        </div>

        {/* Right rail */}
        <div className="flex flex-col gap-5">
          <section className="card p-5">
            <h2 className="mb-3 text-base font-semibold text-ink">For you</h2>
            <ul className="flex flex-col gap-4">
              {forYou.map((f, i) => (
                <li key={i} className="flex gap-3">
                  <Avatar initials={f.initials} colorKey={f.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{f.name}</p>
                    <p className="text-xs text-ink-faint">{f.when} · {f.topic}</p>
                    <p className="mt-1 text-sm text-ink-soft">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="mb-2 text-base font-semibold text-ink">Trending topics</h2>
            <ul className="divide-y divide-line/70">
              {trending.map((t, i) => (
                <li key={i} className="flex items-center justify-between py-2.5">
                  <span className="text-sm font-medium text-ink">{t.topic}</span>
                  <span className="text-xs text-ink-faint">{t.count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-faint">Topics students are asking about in Community right now.</p>
          </section>
        </div>
      </div>
    </>
  );
}
