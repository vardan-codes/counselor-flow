import { Sidebar } from "@/components/sidebar";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-page">
      <Sidebar />
      <main className="scroll-thin h-screen flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-5 lg:px-8 lg:py-7">{children}</div>
      </main>
    </div>
  );
}
