import { Bell, ChevronDown } from "lucide-react";
import { dateRangeLabel } from "@/lib/data";
import { cn } from "@/lib/utils";

export function DateRangeButton() {
  return (
    <button className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink shadow-sm hover:bg-slate-50">
      {dateRangeLabel}
      <ChevronDown className="h-4 w-4 text-ink-muted" />
    </button>
  );
}

export function NotifBell({ count = 13 }: { count?: number }) {
  return (
    <button
      aria-label={`Notifications, ${count} unread`}
      className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"
    >
      <Bell className="h-5 w-5 text-ink-soft" />
      <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white">
        {count}
      </span>
    </button>
  );
}

export function PageHeader({
  title,
  children,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-5 flex flex-wrap items-center justify-between gap-3", className)}>
      <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      <div className="flex items-center gap-3">{children}</div>
    </header>
  );
}
