import Sidebar from "@/components/layout/Sidebar";

export default function CalendarSyncPlaceholderPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar activeMenu="calendar" />
      <main className="flex-1 min-w-0 p-6 lg:p-8" />
    </div>
  );
}
