import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { NotifBell } from "@/components/topbar";

export default function CalendarPage() {
  return (
    <>
      <header className="mb-5 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Calendar</h1>
        <NotifBell />
      </header>
      <div className="card flex flex-col items-center justify-center gap-2 p-16 text-center">
        <CalendarDays className="h-8 w-8 text-brand-500" />
        <h2 className="text-lg font-semibold text-ink">Availability calendar</h2>
        <p className="max-w-sm text-sm text-ink-muted">Set the hours students can book you for meets. Manage upcoming sessions from the Meet tab.</p>
        <Link href="/calls" className="mt-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Go to Meet</Link>
      </div>
    </>
  );
}
