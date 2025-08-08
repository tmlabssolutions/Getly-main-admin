"use client";
import SuspenseWrapper from "@/shared/suspense-wrapper";
import { lazy } from "react";

const NotFoundComponent = lazy(
  () => import("@/features/dashboard/shared/not-found-component")
);

export default function NotFound() {
  return (
    <SuspenseWrapper>
      <NotFoundComponent />
    </SuspenseWrapper>
  );
}
