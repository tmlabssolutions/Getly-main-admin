"use client";
import { DashboardProviders } from "@/features/dashboard/providers";
import { Navbar } from "@/features/dashboard/shared/navbar";
import { SideBar } from "@/features/dashboard/shared/sidebar";

export default function DashboadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-screen h-screen bg-[var(--gray-light)] flex">
      <SideBar />
      <div className="flex flex-col w-[80%] h-full relative">
        <Navbar />
        <div className="w-full h-[90%] gap-10 overflow-y-auto flex flex-col p-5">
        <DashboardProviders>{children}</DashboardProviders>
        </div>
      </div>
    </main>
  );
}
