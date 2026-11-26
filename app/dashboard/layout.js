"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardShell from "./components/DashboardShell";
import Loading from "@/components/shared/Loading";

export default function ProtectedLayout({ children }) {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !token) {
      router.push("/login");
    }
  }, [token, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Loading label="Loading dashboard…" fullScreen />
      </div>
    );
  }

  if (!token) {
    return null;
  }

  // The sidebar shell lives in the layout so it stays mounted across route
  // changes. Only {children} swaps on navigation.
  return <DashboardShell>{children}</DashboardShell>;
}
