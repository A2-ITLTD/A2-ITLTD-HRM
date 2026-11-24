"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogOut, User } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { Badge, Button, Card, Input, PageHeader } from "@/components/dashboard/ui";

export default function SettingsPage() {
  const { user, logout, changePassword } = useAuth();
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (event) => {
    event.preventDefault();

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await changePassword(
        currentPassword,
        newPassword,
        confirmPassword,
      );

      if (!result.success) {
        toast.error(result.message || "Could not change the password.");
        return;
      }

      toast.success("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error("Could not change the password.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Settings"]}
        title="Settings"
        description="Manage your account, password and session."
      />

      <Card title="Profile" description="The account you are signed in with.">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563eb]">
            <User className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-slate-900">
              {user?.name || "Account"}
            </p>
            <p className="truncate text-sm text-slate-500">{user?.email}</p>
          </div>
          <Badge tone="blue" className="capitalize">
            {user?.role}
          </Badge>
        </div>
      </Card>

      <Card
        title="Change password"
        description="Use at least 6 characters for your new password."
      >
        <form className="max-w-lg space-y-4" onSubmit={handleChangePassword}>
          <Input
            id="current-password"
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
          <Input
            id="new-password"
            label="New password"
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
          <Input
            id="confirm-password"
            label="Confirm new password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
          <Button type="submit" icon={Lock} disabled={loading}>
            {loading ? "Updating..." : "Update password"}
          </Button>
        </form>
      </Card>

      <Card
        title="Session"
        description="End your current session and return to the login page."
        className="border-red-100"
      >
        <Button variant="danger" icon={LogOut} onClick={handleLogout}>
          Log out
        </Button>
      </Card>
    </div>
  );
}
