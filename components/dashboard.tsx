"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Eye,
  UserRound,
  ClipboardList,
  CalendarCheck,
  MessageSquare,
  MoreVertical,
  ArrowUp,
} from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Sparkline } from "@/components/charts";
import {
  funnel,
  sparkline,
  buildConnects,
  buildActivity,
  ongoingMeet,
  upcomingMeets,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const FUNNEL_ICONS = [Eye, UserRound, ClipboardList, CalendarCheck];
const FUNNEL_BG = ["bg-blue-50 text-blue-600", "bg-violet-50 text-violet-600", "bg-orange-50 text-orange-600", "bg-green-50 text-green-600"];

export function FunnelCard() {
  const [on, setOn] = useState(true);
  return (
    <section className="card p-5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Funnel</h2>
        <label className="flex items-center gap-2 text-sm text-ink-muted">
          <button
            role="switch"
            aria-checked={on}
            aria-label="Show booking funnel"
            onClick={() => setOn((v) => !v)}
            className={cn("relative h-6 w-11 rounded-full transition-colors", on ? "bg-brand-600" : "bg-slate-300")}
          >
            <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
          </button>
          Funnel
        </label>
      </div>

      <div className="divide-y divide-line/70">
        {funnel.map((stage, i) => {
          const Icon = FUNNEL_ICONS[i];
          return (
            <div key={stage.key} className="grid grid-cols-[minmax(130px,1fr)_minmax(0,2fr)_auto] items-center gap-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full", FUNNEL_BG[i])}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-ink">{stage.label}</p>
                  {stage.pct != null && (
                    <p className="text-xs text-ink-muted">{stage.pct}% of previous stage</p>
                  )}
                </div>
              </div>
              <div className="h-10">
                <Sparkline values={sparkline(i + 3, 44, 0.3)} color={stage.tone} fill={i === 3} />
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-ink">{stage.value.toLocaleString("en-IN")}</p>
                <p className="flex items-center justify-end gap-0.5 text-xs font-medium text-emerald-600">
                  <ArrowUp className="h-3 w-3" /> {stage.delta}% from last month
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function StudentConnects() {
  const connects = buildConnects(40);
  return (
    <section className="card flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Student connects</h2>
        <button className="text-sm font-medium text-brand-600 hover:underline">View more</button>
      </div>
      <ul className="scroll-thin -mx-1 max-h-[360px] divide-y divide-line/70 overflow-y-auto px-1">
        {connects.map((c, i) => (
          <li key={i} className="flex items-center gap-3 py-2.5">
            <Avatar initials={c.student.initials} colorKey={c.student.name} size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{c.student.name}</p>
              <p className="truncate text-xs text-ink-muted">Paid {c.amount} · {c.when}</p>
            </div>
            <Link
              href={`/chats?id=${c.student.id}`}
              aria-label="Chat"
              className="grid h-9 w-9 place-items-center rounded-full text-ink-muted hover:bg-slate-100 hover:text-ink"
            >
              <MessageSquare className="h-[18px] w-[18px]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function KindBadge({ kind }: { kind: "Student" | "Parent" }) {
  return (
    <span
      className={cn(
        "rounded-md px-1.5 py-0.5 text-[11px] font-medium",
        kind === "Student" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700"
      )}
    >
      {kind}
    </span>
  );
}

export function UpcomingMeets() {
  return (
    <section className="card flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Upcoming meets</h2>
        <Link href="/calls" className="text-sm font-medium text-brand-600 hover:underline">All →</Link>
      </div>
      <p className="mb-1 text-xs font-medium text-ink-muted">Today</p>
      <ul className="scroll-thin -mx-1 max-h-[360px] divide-y divide-line/70 overflow-y-auto px-1">
        {/* Ongoing */}
        <li className="flex items-center gap-3 py-3">
          <span className="w-14 shrink-0 text-xs font-medium text-ink-muted">{ongoingMeet.time}</span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              {ongoingMeet.student.name} <KindBadge kind={ongoingMeet.student.kind} />
            </p>
            <p className="text-xs font-medium text-rose-600">{ongoingMeet.note}</p>
          </div>
          <Link href={`/calls`} className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700">
            Join now
          </Link>
          <button aria-label="Meet options" className="text-ink-faint hover:text-ink"><MoreVertical className="h-4 w-4" /></button>
        </li>
        {upcomingMeets.map((m, i) => (
          <li key={i} className="flex items-center gap-3 py-3">
            <span className="w-14 shrink-0 text-xs font-medium text-ink-muted">{m.time}</span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                {m.student.name} <KindBadge kind={m.student.kind} />
              </p>
              <p className="text-xs text-ink-muted">{m.duration} · {m.note}</p>
            </div>
            <button className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50">Join</button>
            <button aria-label="Meet options" className="text-ink-faint hover:text-ink"><MoreVertical className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CommunityCard() {
  return (
    <section className="card p-6 text-center">
      <h2 className="text-base font-semibold text-ink">Make your first post</h2>
      <p className="mx-auto mt-1 max-w-xs text-sm text-ink-muted">Share an admissions tip in Community.</p>
      <Link
        href="/community"
        className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
      >
        Write a post
      </Link>
    </section>
  );
}

export function RecentActivity() {
  const activity = buildActivity(26);
  return (
    <section className="card flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Recent activity</h2>
        <button className="text-sm font-medium text-brand-600 hover:underline">View more</button>
      </div>
      <ul className="scroll-thin -mx-1 max-h-[520px] divide-y divide-line/70 overflow-y-auto px-1">
        {activity.map((a, i) => (
          <li key={i} className="flex items-center gap-3 py-2.5">
            <Avatar initials={a.initials} colorKey={a.name ?? "x"} muted={!a.initials} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{a.name}</p>
              <p className="truncate text-xs text-ink-muted">{a.action} · {a.when}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
