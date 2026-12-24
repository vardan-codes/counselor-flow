import { Bell, ChevronDown } from "lucide-react";
import { dateRangeLabel } from "@/lib/data";
import { cn } from "@/lib/utils";

export function DateRangeButton() {
  return (
    <button className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:bg-sunken">
      {dateRangeLabel}
      <ChevronDown className="h-4 w-4 text-ink-muted" />
    </button>
  );
}

export function NotifBell({ count = 13 }: { count?: number }) {
  return (
    <button
      aria-label={`Notifications, ${count} unread`}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:bg-sunken"
    >
      <Bell className="h-[18px] w-[18px]" strokeWidth={1.6} />
      {count}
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
