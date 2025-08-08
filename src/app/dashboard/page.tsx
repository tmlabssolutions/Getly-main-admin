'use client'
import SuspenseWrapper from "@/shared/suspense-wrapper";
import { lazy } from "react";

const HomePageComponent = lazy(
  () => import("@/features/dashboard/home/pages/home-page-component")
);

export default function DashboardHomePage() {
  return (
    <SuspenseWrapper>
      <HomePageComponent />
    </SuspenseWrapper>
  );
}
