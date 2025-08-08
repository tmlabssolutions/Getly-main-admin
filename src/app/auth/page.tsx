"use client";
import dynamic from "next/dynamic";
import React, { Suspense } from "react";

const LoginPageComponent = React.lazy(
  () => import("@/features/auth/pages/login-page-component")
);

export default function LoginPage() {
  return (
    <Suspense fallback={<></>}>
      <LoginPageComponent />;
    </Suspense>
  );
}
