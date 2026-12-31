import type { Metadata } from "next";
import DashboardView from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard — HireFlow AI",
  description:
    "Manage active job openings and monitor autonomous AI screening.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
