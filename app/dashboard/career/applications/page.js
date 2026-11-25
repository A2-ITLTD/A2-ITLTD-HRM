"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Download, Mail, Phone, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL;
const STATUSES = ["received", "reviewing", "shortlisted", "rejected", "hired"];

const statusTone = (status) => {
  if (status === "hired" || status === "shortlisted") return "green";
  if (status === "rejected") return "slate";
  if (status === "reviewing") return "blue";
  return "slate";
};

export default function CareerApplicationsPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");

  const load = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/career-applications`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to load applications");
      const data = await response.json();
      setApplications(Array.isArray(data.applications) ? data.applications : []);
    } catch (error) {
      toast.error("Could not load applications.");
    } finally {
      setLoading(false);
    }
  };

  const roles = useMemo(
    () => [...new Set(applications.map((item) => item.position).filter(Boolean))],
    [applications],
  );

  const byRole = useMemo(
    () =>
      roleFilter === "all"
        ? applications
        : applications.filter((item) => item.position === roleFilter),
    [applications, roleFilter],
  );

  const filtered = useMemo(
    () =>
      statusFilter === "all"
        ? byRole
        : byRole.filter((item) => (item.status || "received") === statusFilter),
    [byRole, statusFilter],
  );

  const countFor = (status) =>
    byRole.filter((item) => (item.status || "received") === status).length;

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this candidate information?",
      )
    ) {
      return;
    }
    try {
      const response = await fetch(
        `${API}/api/career-applications/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (!response.ok) throw new Error("Failed to delete");
      toast.success("Application deleted.");
      await load();
    } catch (error) {
      toast.error("Could not delete the application.");
    }
  };

  const handleDeleteAll = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this candidate information? This will delete ALL applications.",
      )
    ) {
      return;
    }
    try {
      const response = await fetch(`${API}/api/career-applications/all`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete all");
      setStatusFilter("all");
      toast.success("All applications deleted.");
      await load();
    } catch (error) {
      toast.error("Could not delete all applications.");
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAdmin, isModerator]);

  const handleStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/api/career-applications/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Failed to update status");
      setApplications((current) =>
        current.map((item) => (item._id === id ? { ...item, status } : item)),
      );
      toast.success("Status updated.");
    } catch (error) {
      toast.error("Could not update the status.");
    }
  };

  const handleDownload = async (id, filename) => {
    try {
      const response = await fetch(`${API}/api/career-applications/${id}/resume`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to load CV");

      const contentType = response.headers.get("content-type") || "";
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = objectUrl;
      link.target = "_blank";
      link.rel = "noopener";
      if (!contentType.includes("pdf") && filename) link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    } catch (error) {
      toast.error("Could not open the CV.");
    }
  };

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-600">
          Access denied. Admin or moderator only.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Career", "Applications"]}
        title="Applications"
        description="Review applications submitted from the careers page."
        actions={
          <div className="flex items-center gap-2">
            <Badge tone="slate">{applications.length} total</Badge>
            {isAdmin && applications.length > 0 ? (
              <Button variant="danger" icon={Trash2} onClick={handleDeleteAll}>
                Delete all
              </Button>
            ) : null}
          </div>
        }
      />

      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-3">
          <span className="text-sm font-medium text-slate-700">Filter by role</span>
          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            className="max-w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
            aria-label="Filter by role"
          >
            <option value="all">All roles ({applications.length})</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-700">Filter by status</span>
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                statusFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All ({byRole.length})
            </button>
            {STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  statusFilter === status
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)} ({countFor(status)})
              </button>
            ))}
          </div>
          {statusFilter !== "all" || roleFilter !== "all" ? (
            <button
              type="button"
              onClick={() => {
                setStatusFilter("all");
                setRoleFilter("all");
              }}
              className="text-sm font-medium text-blue-700 hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </Card>

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={Mail}
            title={statusFilter === "all" ? "No applications yet" : "No applications with this status"}
            description={
              statusFilter === "all"
                ? "Applications submitted from the careers page will appear here."
                : "Try another status or clear the filter."
            }
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((application) => (
            <Card key={application._id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {application.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Applied for: {application.position}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                      {application.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                      {application.phone}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={statusTone(application.status)}>
                    {application.status || "received"}
                  </Badge>
                  <select
                    value={application.status || "received"}
                    onChange={(event) => handleStatus(application._id, event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
                    aria-label={`Status for ${application.name}`}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                  {application.resume?.originalName ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Download}
                      onClick={() =>
                        handleDownload(
                          application._id,
                          application.resume?.originalName,
                        )
                      }
                    >
                      View CV
                    </Button>
                  ) : null}
                  {isAdmin ? (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${application.name}`}
                      onClick={() => handleDelete(application._id)}
                    />
                  ) : null}
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">
                {application.message}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {application.location ? <span>Location: {application.location}</span> : null}
                {application.portfolio ? (
                  <a
                    href={application.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline"
                  >
                    Portfolio / LinkedIn
                  </a>
                ) : null}
                {application.createdAt ? (
                  <span>
                    Submitted: {new Date(application.createdAt).toLocaleString()}
                  </span>
                ) : null}
                {application.jobSlug ? <span>Job: {application.jobSlug}</span> : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
