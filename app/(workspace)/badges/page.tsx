import {
  Award,
  Globe,
  Zap,
  Medal,
  GraduationCap,
  MessageSquare,
  Star,
  FileText,
  Users,
  BadgeCheck,
} from "lucide-react";
import { NotifBell } from "@/components/topbar";
import { badges } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ElementType> = {
  award: Award,
  globe: Globe,
  zap: Zap,
  medal: Medal,
  graduation: GraduationCap,
  message: MessageSquare,
  star: Star,
  file: FileText,
  users: Users,
  check: BadgeCheck,
};

export default function BadgesPage() {
  return (
    <>
      <header className="mb-5 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Badges</h1>
        <NotifBell />
      </header>

      <section className="card p-5">
        <h2 className="mb-4 text-base font-semibold text-ink">Your badges</h2>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3 lg:grid-cols-4">
          {badges.map((b) => {
            const Icon = ICONS[b.icon] ?? Award;
            return (
              <div
                key={b.label}
                className={cn("flex flex-col gap-2 bg-white p-5", b.locked ? "opacity-60" : "")}
              >
                <Icon className={cn("h-5 w-5", b.locked ? "text-ink-faint" : "text-brand-600")} />
                <div>
                  <p className={cn("text-sm font-semibold", b.locked ? "text-ink-muted" : "text-ink")}>{b.label}</p>
                  {b.locked && <p className="text-xs text-ink-faint">Locked</p>}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-ink-faint">Badges appear on your public counselor card in the GradRight student app.</p>
      </section>
    </>
  );
}
