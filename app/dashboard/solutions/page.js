"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, PageHeader } from "@/components/dashboard/ui";
import SolutionManager from "@/components/dashboard/solutions/SolutionManager";
import SolutionGroupManager from "@/components/dashboard/solutions/SolutionGroupManager";

export default function SolutionsPage() {
  const { token, isAdmin, isModerator } = useAuth();

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-600">
          Access Denied. Admin or Moderator only.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        breadcrumb={["Dashboard", "Commerce", "Solutions"]}
        title="Solutions"
        description="Manage the solution cards, their groups, and the headings shown on the solutions page and in the navbar."
      />
      <SolutionManager token={token} />
      <SolutionGroupManager token={token} />
    </div>
  );
}
