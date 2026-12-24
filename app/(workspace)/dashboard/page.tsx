import { NotifBell } from "@/components/topbar";
import {
  WhatsNew,
  FunnelCard,
  UpcomingMeets,
  JourneyCard,
  LatestCommunity,
} from "@/components/dashboard";
import { greeting } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <header className="mb-6 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-9 tracking-tight text-ink">{greeting.title}</h1>
          <p className="text-[15px] leading-6 text-ink-muted">{greeting.subtitle}</p>
        </div>
        <NotifBell />
      </header>

      <div className="flex flex-col gap-6">
        <WhatsNew />

        <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
          <div className="flex min-w-0 flex-col gap-6 xl:flex-[3]">
            <FunnelCard />
            <UpcomingMeets />
          </div>
          <aside className="flex flex-col gap-6 xl:flex-[2]">
            <JourneyCard />
            <LatestCommunity />
          </aside>
        </div>
      </div>
    </>
  );
}
