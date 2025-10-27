"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { MainDashboard } from "@/components/main-dashboard";
import { withAuth } from "@/components/with-auth";

function DashboardPage() {
  return (
    <DashboardLayout>
      <MainDashboard />
    </DashboardLayout>
  );
}

export default withAuth(DashboardPage);
