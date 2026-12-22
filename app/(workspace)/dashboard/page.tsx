import { PageHeader, DateRangeButton, NotifBell } from "@/components/topbar";
import {
  FunnelCard,
  StudentConnects,
  UpcomingMeets,
  CommunityCard,
  RecentActivity,
} from "@/components/dashboard";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard">
        <DateRangeButton />
        <NotifBell />
      </PageHeader>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="flex flex-col gap-5 xl:col-span-2">
          <FunnelCard />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <StudentConnects />
            <UpcomingMeets />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <CommunityCard />
          <RecentActivity />
        </div>
      </div>
    </>
  );
}
