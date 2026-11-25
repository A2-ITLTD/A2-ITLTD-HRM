"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Pencil,
  Plus,
  Power,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  PageHeader,
} from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL;
const EMPTY_FORM = { name: "", email: "", password: "", role: "moderator" };

export default function UsersPage() {
  const { token, isAdmin, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not load users.");
        return;
      }

      setUsers(data.users || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Could not load users.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAdmin && token) fetchUsers();
  }, [fetchUsers, isAdmin, token]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("action") === "create") {
      setEditingUser(null);
      setForm(EMPTY_FORM);
      setShowForm(true);
    }
  }, []);

  const setField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const openCreate = () => {
    setEditingUser(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (account) => {
    setEditingUser(account);
    setForm({
      name: account.name,
      email: account.email,
      password: "",
      role: account.role,
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!editingUser && form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    setSaving(true);

    try {
      const editing = Boolean(editingUser);
      const response = await fetch(
        editing
          ? `${API}/api/users/${editingUser._id}`
          : `${API}/api/users/create`,
        {
          method: editing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(
            editing
              ? {
                  name: form.name,
                  email: form.email,
                  role: form.role,
                }
              : form,
          ),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not save the user.");
        return;
      }

      toast.success(
        editing ? "User updated." : data.message || "User created.",
      );
      setShowForm(false);
      await fetchUsers();
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error("Could not save the user.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (account) => {
    try {
      const response = await fetch(`${API}/api/users/${account._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !account.isActive }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not update the user.");
        return;
      }

      toast.success(
        account.isActive ? "User deactivated." : "User activated.",
      );
      await fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Could not update the user.");
    }
  };

  const handleDelete = async (account) => {
    if (!window.confirm(`Delete ${account.name}? This cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/users/${account._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not delete the user.");
        return;
      }

      toast.success("User deleted.");
      await fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Could not delete the user.");
    }
  };

  if (!isAdmin) {
    return (
      <Card>
        <EmptyState
          icon={ShieldCheck}
          title="Access denied"
          description="Only admins can manage user accounts."
        />
      </Card>
    );
  }

  const filteredUsers = users.filter((account) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      account.name?.toLowerCase().includes(query) ||
      account.email?.toLowerCase().includes(query);
    const matchesRole = roleFilter === "all" || account.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  const adminCount = users.filter((account) => account.role === "admin").length;

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "System", "Users"]}
        title="Users"
        description="Create and manage admin and moderator accounts."
        actions={
          <>
            <Badge tone="blue">{adminCount} admins</Badge>
            <Button icon={Plus} onClick={openCreate}>
              Add user
            </Button>
          </>
        }
      />

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingUser ? "Edit user" : "New user"}
        description={
          editingUser
            ? "Update the account details and access role."
            : "Create an account for an admin or moderator."
        }
      >
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="user-name"
              label="Full name"
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder="Jane Doe"
              required
            />
            <Input
              id="user-email"
              label="Email address"
              type="email"
              value={form.email}
              onChange={(event) => setField("email", event.target.value)}
              placeholder="jane@a2it.com"
              required
            />
            <div>
              <label
                htmlFor="user-role"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Role
              </label>
              <select
                id="user-role"
                value={form.role}
                onChange={(event) => setField("role", event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15"
              >
                <option value="moderator">Moderator</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {!editingUser ? (
              <Input
                id="user-password"
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) => setField("password", event.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                required
              />
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : editingUser ? "Save changes" : "Create user"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Card
        title="All users"
        description="Accounts with access to the dashboard."
        actions={<Badge tone="slate">{users.length} total</Badge>}
      >
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="user-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name or email..."
              className="pl-9"
            />
          </div>
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15 sm:w-40"
          >
            <option value="all">All roles</option>
            <option value="admin">Admins</option>
            <option value="moderator">Moderators</option>
          </select>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : filteredUsers.length === 0 ? (
          <EmptyState
            icon={Users}
            title={users.length ? "No matching users" : "No users yet"}
            description={
              users.length
                ? "Try a different search or role filter."
                : "Use the Add user button to create the first account."
            }
            action={
              users.length ? undefined : (
                <Button icon={Plus} onClick={openCreate}>
                  Add user
                </Button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((account) => {
                  const isSelf =
                    account._id === user?._id || account._id === user?.id;
                  return (
                    <tr key={account._id} className="hover:bg-slate-50">
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-[#2563eb]">
                            {account.name?.charAt(0).toUpperCase() || "?"}
                          </span>
                          <span className="font-medium text-slate-900">
                            {account.name}
                            {isSelf ? (
                              <span className="ml-2 text-xs font-normal text-slate-400">
                                you
                              </span>
                            ) : null}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 text-slate-600">{account.email}</td>
                      <td className="py-3.5">
                        <Badge tone={account.role === "admin" ? "red" : "blue"}>
                          {account.role}
                        </Badge>
                      </td>
                      <td className="py-3.5">
                        <Badge tone={account.isActive === false ? "slate" : "green"}>
                          {account.isActive === false ? "Inactive" : "Active"}
                        </Badge>
                      </td>
                      <td className="py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={Pencil}
                            aria-label={`Edit ${account.name}`}
                            onClick={() => openEdit(account)}
                          />
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={Power}
                            aria-label={
                              account.isActive === false
                                ? `Activate ${account.name}`
                                : `Deactivate ${account.name}`
                            }
                            title={isSelf ? "You cannot change your own status" : undefined}
                            disabled={isSelf}
                            onClick={() => handleToggleActive(account)}
                          />
                          <Button
                            variant="danger"
                            size="sm"
                            icon={Trash2}
                            aria-label={`Delete ${account.name}`}
                            title={isSelf ? "You cannot delete your own account" : undefined}
                            disabled={isSelf}
                            onClick={() => handleDelete(account)}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
