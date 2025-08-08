"use client";
import SuspenseWrapper from "@/shared/suspense-wrapper";
import { lazy } from "react";

const UserDetailsComponent = lazy(
  () => import("@/features/dashboard/home/pages/user-page-component")
);

export default function UserDetailsPage() {
  return (
    <SuspenseWrapper>
      <UserDetailsComponent />
    </SuspenseWrapper>
  );
}
