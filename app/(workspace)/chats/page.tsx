"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Phone, ChevronRight, Send } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { buildConversations, sampleThread } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "All", count: 231 },
  { key: "unread", label: "Unread", count: 5 },
  { key: "student", label: "Initiated by student", count: 228 },
  { key: "you", label: "Initiated by you", count: 3 },
];

function KindBadge({ kind }: { kind: "Student" | "Parent" }) {
  return (
    <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium", kind === "Student" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700")}>
      {kind}
    </span>
  );
}

export default function ChatsPage() {
  const conversations = useMemo(() => buildConversations(), []);
  const [activeId, setActiveId] = useState(conversations[0]?.id);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = conversations.filter((c) => {
    if (filter === "unread" && !c.unread) return false;
    if (query && !c.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold tracking-tight text-ink">Chats</h1>
      <div className="grid h-[calc(100vh-150px)] grid-cols-1 gap-4 lg:grid-cols-[340px_1fr]">
        {/* Conversation list */}
        <aside className="card flex min-h-0 flex-col p-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search conversations…"
                className="w-full rounded-xl border border-line bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-300 focus:bg-white"
              />
            </div>
            <button aria-label="Filter" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line text-ink-muted hover:bg-slate-50">
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 px-1 text-sm" role="group" aria-label="Conversation filters">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn("flex items-center gap-1 border-b-2 pb-1 font-medium transition-colors", filter === f.key ? "border-brand-600 text-ink" : "border-transparent text-ink-muted hover:text-ink")}
              >
                {f.label}
                <span className={cn("text-xs", filter === f.key ? "text-brand-600" : "text-ink-faint")}>{f.count}</span>
              </button>
            ))}
          </div>

          <ul className="scroll-thin mt-2 min-h-0 flex-1 overflow-y-auto">
            {filtered.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setActiveId(c.id)}
                  className={cn("flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-colors", c.id === active?.id ? "bg-brand-50" : "hover:bg-slate-50")}
                >
                  <Avatar initials={c.initials} colorKey={c.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 truncate">
                        <span className="truncate text-sm font-semibold text-ink">{c.name}</span>
                        <KindBadge kind={c.kind} />
                      </span>
                      <span className={cn("shrink-0 text-xs", c.unread ? "font-semibold text-brand-600" : "text-ink-faint")}>{c.time}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-muted">{c.preview}</p>
                  </div>
                  {c.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-600" />}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Thread */}
        <section className="card flex min-h-0 flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line p-4">
            <div className="flex items-center gap-3">
              <Avatar initials={active?.initials ?? ""} colorKey={active?.name ?? ""} size="md" />
              <div>
                <p className="text-sm font-semibold text-ink">{active?.name}</p>
                <p className="text-xs text-ink-muted">{active?.kind} · Meet in progress</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-ink-faint" />
          </div>

          <div className="flex items-center justify-between gap-3 bg-emerald-50 px-4 py-2.5">
            <div>
              <p className="text-sm font-semibold text-ink">On a meet</p>
              <p className="text-xs text-ink-muted">Today · 5:45 PM · Ending in 41:19 minutes</p>
            </div>
            <button className="text-sm font-semibold text-emerald-700 hover:underline">Join now</button>
          </div>

          <div className="scroll-thin flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5">
            {sampleThread.map((m, i) => (
              <div key={i} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
                <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 text-sm", m.from === "me" ? "bg-ink text-white" : "bg-slate-100 text-ink")}>
                  <p>{m.text}</p>
                  <p className={cn("mt-1 text-[11px]", m.from === "me" ? "text-white/60" : "text-ink-faint")}>{m.time}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-center gap-2 py-1 text-xs text-ink-muted">
              <Phone className="h-3.5 w-3.5" /> Meet in progress · 45 min
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-line p-4">
            <input placeholder="Write a message…" className="flex-1 rounded-xl border border-line bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:bg-white" />
            <button className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
