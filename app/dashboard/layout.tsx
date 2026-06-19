"use client";
import dynamic from "next/dynamic";

const DashboardLayout = dynamic(
  () => import("@/components/DashboardLayout").then((m) => ({ default: m.DashboardLayout })),
  { ssr: false, loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
    </div>
  )}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
