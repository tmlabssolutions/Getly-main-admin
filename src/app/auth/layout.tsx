'use client'
import React, { Suspense } from "react";

const AuthSideBar = React.lazy(() => import("@/features/auth/components/auth-sidebar"));

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="h-screen w-screen flex">
      <Suspense fallback={<>{/* Next.js will show /auth/loading.tsx here if present */}</>}>
        <AuthSideBar />
      </Suspense>
      {children}
    </main>
  );
}
