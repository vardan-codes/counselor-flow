"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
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

type Item = { href: string; label: string; icon: React.ElementType; badge?: number; dot?: boolean };

const GROUPS: Item[][] = [
  [{ href: "/dashboard", label: "Dashboard", icon: Home }],
  [
    { href: "/chats", label: "Chats", icon: MessageSquare, dot: true },
    { href: "/calls", label: "Meet", icon: Video },
    { href: "/community", label: "Community", icon: Users },
  ],
  [
    { href: "/profile", label: "Profile", icon: User },
    { href: "/transactions", label: "Transactions", icon: Wallet },
    { href: "/reviews", label: "Reviews", icon: Star },
    { href: "/badges", label: "Badges", icon: Medal },
  ],
];

function Logo() {
  return (
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600">
      <span className="h-3.5 w-3.5 rotate-45 rounded-[3px] border-2 border-white" />
    </span>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/") || (href === "/profile" && pathname.startsWith("/profile"));

  return (
    <aside
      className={cn(
        "sticky top-0 z-30 flex h-screen shrink-0 flex-col border-r border-line bg-white transition-all duration-200",
        expanded ? "w-60" : "w-[60px]"
      )}
    >
      <div className={cn("flex items-center gap-2 px-3.5 py-4", expanded ? "justify-between" : "justify-center")}>
        <Link href="/dashboard" aria-label="GradRight dashboard" className="flex items-center gap-2">
          <Logo />
          {expanded && <span className="text-sm font-semibold text-ink">GradRight</span>}
        </Link>
      </div>

      <button
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle Sidebar"
        className={cn(
          "mx-2 mb-2 flex items-center gap-3 rounded-lg px-2.5 py-2 text-ink-muted hover:bg-slate-50",
          expanded ? "justify-start" : "justify-center"
        )}
      >
        <PanelLeft className="h-5 w-5" />
        {expanded && <span className="text-sm">Collapse</span>}
      </button>

      <nav className="flex flex-1 flex-col gap-4 px-2" aria-label="Main navigation">
        {GROUPS.map((group, gi) => (
          <ul key={gi} className="flex flex-col gap-1">
            {gi > 0 && <li className="mx-2 mb-1 border-t border-line" aria-hidden />}
            {group.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    title={!expanded ? item.label : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                      active ? "bg-brand-50 text-brand-700" : "text-ink-muted hover:bg-slate-50 hover:text-ink",
                      !expanded && "justify-center"
                    )}
                  >
                    <span className="relative">
                      <Icon className="h-5 w-5" />
                      {item.dot && (
                        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-white" />
                      )}
                    </span>
                    {expanded && <span>{item.label}</span>}
                    {!expanded && (
                      <span className="pointer-events-none absolute left-full ml-2 z-50 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-white group-hover:block">
                        {item.label}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </nav>

      <div className={cn("flex items-center gap-2 border-t border-line p-2.5", expanded ? "justify-start" : "justify-center")}>
        <button
          aria-label="Account menu"
          className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-semibold text-white"
        >
          {counselor.initials}
        </button>
        {expanded && (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{counselor.name}</p>
            <p className="truncate text-xs text-ink-muted">{counselor.role}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
