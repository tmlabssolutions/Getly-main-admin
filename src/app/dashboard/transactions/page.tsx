"use client";

import SuspenseWrapper from "@/shared/suspense-wrapper";
import { lazy } from "react";

const TransactionPageComponent = lazy(
  () =>
    import("@/features/dashboard/transactions/pages/transaction-page-component")
);

export default function TransactionPage() {
  return (
    <SuspenseWrapper>
      <TransactionPageComponent />
    </SuspenseWrapper>
  );
}
