import { DashboardLayout } from "@/components/dashboard-layout";
import { MainDashboard } from "@/components/main-dashboard";

export default function Home() {
  return (
    <DashboardLayout>
      <MainDashboard />
    </DashboardLayout>
  );
}
