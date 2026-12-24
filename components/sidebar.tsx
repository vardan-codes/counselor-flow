"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  Video,
  Users,
  User,
  Wallet,
  Star,
  Medal,
  PanelLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { counselor } from "@/lib/data";

type Item = { href: string; label: string; icon: React.ElementType; badge?: number };

const GROUPS: Item[][] = [
  [{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  [
    { href: "/chats", label: "Chat", icon: MessageSquare, badge: 5 },
    { href: "/calls", label: "Meets", icon: Video },
    { href: "/community", label: "Community", icon: Users },
  ],
  [
    { href: "/profile", label: "My profile", icon: User },
    { href: "/transactions", label: "Transactions", icon: Wallet },
    { href: "/reviews", label: "Reviews", icon: Star },
    { href: "/badges", label: "Badges", icon: Medal },
  ],
];

function Logo({ expanded }: { expanded: boolean }) {
  return (
    <Link href="/dashboard" aria-label="GradRight dashboard" className="flex items-center gap-2.5 px-2">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-600">
        <span className="h-3.5 w-3.5 rotate-45 rounded-[3px] border-2 border-white" />
      </span>
      {expanded && <span className="text-[17px] font-bold tracking-tight text-white">GradRight</span>}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/") || (href === "/profile" && pathname.startsWith("/profile"));

  return (
    <aside
      className={cn(
        "sticky top-0 z-30 flex h-screen shrink-0 flex-col gap-6 bg-night px-4 py-6 transition-all duration-200",
        expanded ? "w-[236px]" : "w-[76px]"
      )}
    >
      <div className={cn("flex items-center", expanded ? "justify-between" : "justify-center")}>
        <Logo expanded={expanded} />
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-label="Toggle Sidebar"
          className={cn(
            "grid h-8 w-8 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white",
            !expanded && "hidden"
          )}
        >
          <PanelLeft className="h-[18px] w-[18px]" />
        </button>
      </div>

      {!expanded && (
        <button
          onClick={() => setExpanded(true)}
          aria-label="Toggle Sidebar"
          className="mx-auto grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white"
        >
          <PanelLeft className="h-[18px] w-[18px]" />
        </button>
      )}

      <nav className="flex flex-1 flex-col gap-1" aria-label="Main navigation">
        {GROUPS.map((group, gi) => (
          <div key={gi} className="flex flex-col gap-1">
            {gi > 0 && <div className="my-1.5 border-t border-white/10" aria-hidden />}
            {group.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={!expanded ? item.label : undefined}
                  className={cn(
                    "group relative flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                    active ? "bg-white/[0.12] text-white" : "text-white/70 hover:bg-white/[0.08] hover:text-white",
                    !expanded && "justify-center px-0"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" strokeWidth={1.6} />
                  {expanded && <span className="flex-1">{item.label}</span>}
                  {expanded && item.badge && (
                    <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">{item.badge}</span>
                  )}
                  {!expanded && item.badge && (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-night" />
                  )}
                  {!expanded && (
                    <span className="pointer-events-none absolute left-full z-50 ml-2 hidden whitespace-nowrap rounded-md bg-night-900 px-2 py-1 text-xs text-white shadow-lg ring-1 ring-white/10 group-hover:block">
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={cn("flex items-center gap-3 border-t border-white/10 pt-4", !expanded && "justify-center")}>
        <button
          aria-label="Account menu"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-semibold text-white"
        >
          {counselor.initials}
        </button>
        {expanded && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{counselor.name}</p>
            <p className="truncate text-xs text-white/50">{counselor.role}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
