'use client';
import SuspenseWrapper from "@/shared/suspense-wrapper";
import { lazy } from "react";

const FinanceManagementComponent = lazy(
  () =>
    import(
      "@/features/dashboard/finance-management/pages/finance-management-component"
    )
);

export default function FinanceManagement() {
  return (
    <SuspenseWrapper>
      <FinanceManagementComponent />
    </SuspenseWrapper>
  );
}
