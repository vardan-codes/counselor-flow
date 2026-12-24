"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Eye,
  UserRound,
  CalendarDays,
  MessageSquare,
  MoreHorizontal,
  Video,
  Star,
  Users,
  PenLine,
} from "lucide-react";
import {
  whatsNew,
  funnelRanges,
  funnelLabels,
  upcomingDays,
  journey,
  latestPosts,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const NEW_ICONS = { eye: Eye, user: UserRound, calendar: CalendarDays, message: MessageSquare } as const;

export function WhatsNew() {
  return (
    <section aria-label="What's new" className="flex flex-col gap-2">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight text-ink">What&apos;s new</h2>
        <span className="text-[13px] text-ink-muted">Since your last visit on Sat 19 Dec</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {whatsNew.map((s) => {
          const Icon = NEW_ICONS[s.icon];
          return (
            <div key={s.label} className="card flex flex-col gap-4 p-5">
              <span className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="text-sm font-medium text-ink-muted">{s.label}</span>
              </span>
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[32px] font-semibold leading-9 tracking-tight text-ink">{s.value}</span>
                <button className="text-[13px] font-semibold text-brand-600 hover:underline">{s.action}</button>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function FunnelCard() {
  const [range, setRange] = useState<"7" | "30" | "90">("30");
  const v = funnelRanges[range];
  const pct = (a: number, b: number) => Math.round((a / b) * 100) + "%";

  return (
    <section className="card flex flex-col gap-4 p-5">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight text-ink">Your funnel</h2>
        <div role="group" aria-label="Time period" className="flex gap-1 rounded-full bg-[#f0f0f9] p-1">
          {(["7", "30", "90"] as const).map((k) => (
            <button
              key={k}
              onClick={() => setRange(k)}
              aria-pressed={range === k}
              className={cn(
                "h-8 rounded-full px-4 text-[13px] font-semibold transition-colors",
                range === k ? "bg-[#03020c] text-white" : "text-ink-muted hover:text-ink"
              )}
            >
              {k} days
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {v.map((n, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="flex w-[148px] shrink-0 flex-col">
              <span className="text-sm font-semibold leading-5 text-ink">{funnelLabels[i]}</span>
              <span className="text-xs leading-4 text-ink-muted">
                {i ? `${pct(n, v[i - 1])} of previous step` : `Last ${range} days`}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div
                className={cn("h-6 rounded-md", i === 3 ? "bg-brand-600" : "bg-brand-200")}
                style={{ width: `${Math.max(2, (n / v[0]) * 100)}%` }}
              />
            </div>
            <span className="w-14 shrink-0 text-right text-lg font-semibold text-ink">{n.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>

      <p className="border-t border-line pt-4 text-sm leading-5 text-ink-muted">
        Your biggest drop is from profile viewed to booking started: {pct(v[2], v[1])} of viewers begin a booking
      </p>
    </section>
  );
}

export function UpcomingMeets() {
  return (
    <section className="card flex flex-col px-2 py-3">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 px-3">
        <h2 className="text-base font-semibold tracking-tight text-ink">Upcoming meets</h2>
        <Link href="/calls" className="text-[13px] font-semibold text-brand-600 hover:underline">See all</Link>
      </div>
      {upcomingDays.map((d) => (
        <div key={d.title}>
          <h3 className="px-3 pb-1 pt-3 text-[13px] font-semibold leading-4 text-ink-muted">{d.title}</h3>
          {d.meets.map((m, i) => (
            <div
              key={i}
              className={cn("flex min-h-12 items-center gap-3 rounded-xl py-1 pl-3 pr-1", m.live && "bg-brand-50")}
            >
              <span className="w-[72px] shrink-0 text-sm font-semibold text-ink">{m.time}</span>
              <div className="flex flex-1 flex-wrap items-baseline gap-x-3 py-1">
                <span className="text-sm font-semibold leading-5 text-ink">{m.name}</span>
                <span className="text-[13px] leading-5 text-ink-muted">{m.meta}</span>
              </div>
              {m.live && (
                <Link
                  href="/calls"
                  className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <Video className="h-[18px] w-[18px]" strokeWidth={1.6} /> Join
                </Link>
              )}
              <button aria-label="More options" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-sunken">
                <MoreHorizontal className="h-[18px] w-[18px]" />
              </button>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

export function JourneyCard() {
  return (
    <section className="flex flex-col gap-5 rounded-3xl bg-gradient-to-br from-night via-night to-night-end p-6 text-white">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Your journey so far</h2>
        <Link href="/profile" className="text-[13px] font-semibold text-brand-300 hover:underline">View profile</Link>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Star className="h-8 w-8 fill-rating text-rating" />
        <span className="text-5xl font-semibold leading-none tracking-tight">{journey.rating}</span>
        <span className="flex flex-col text-[13px] leading-[18px] text-white/70">
          <span>Your rating</span>
          <span className="font-semibold text-white">{journey.reviews}</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-[13px] text-white/70"><Eye className="h-4 w-4" strokeWidth={1.6} /> Total impressions</span>
          <span className="text-2xl font-semibold tracking-tight">{journey.impressions}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-[13px] text-white/70"><Users className="h-4 w-4" strokeWidth={1.6} /> Total connects</span>
          <span className="text-2xl font-semibold tracking-tight">{journey.connects}</span>
        </div>
      </div>
    </section>
  );
}

export function LatestCommunity() {
  return (
    <section className="card flex flex-col px-2 py-3">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 px-3 pb-1">
        <h2 className="text-base font-semibold tracking-tight text-ink">Latest in community</h2>
        <Link href="/community" className="text-[13px] font-semibold text-brand-600 hover:underline">See all</Link>
      </div>

      <div className="mx-1 mb-1 flex items-center gap-4 rounded-xl bg-brand-50 p-4">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm">
          <PenLine className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <div className="flex min-w-0 flex-col items-start gap-2">
          <span className="text-[15px] font-semibold leading-5 text-ink">Write your first post</span>
          <span className="text-[13px] leading-[19px] text-ink-muted">Share an admissions tip and let students get to know you</span>
          <Link
            href="/community"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-brand-200 bg-white px-4 text-sm font-semibold text-brand-600 hover:bg-brand-50"
          >
            <PenLine className="h-4 w-4" strokeWidth={1.6} /> Write a post
          </Link>
        </div>
      </div>

      {latestPosts.map((p, i) => (
        <Link
          key={i}
          href="/community"
          className="flex flex-col gap-2 border-b border-line px-3 py-4 last:border-0 hover:bg-page"
        >
          <span className="flex items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800">{p.initials}</span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold leading-4 text-ink">{p.name}</span>
              <span className="text-xs leading-4 text-ink-muted">{p.when}</span>
            </span>
          </span>
          <span className="text-sm leading-[22px] text-ink">{p.text}</span>
          <span className="text-xs leading-4 text-ink-muted">{p.stats}</span>
        </Link>
      ))}
    </section>
  );
}
