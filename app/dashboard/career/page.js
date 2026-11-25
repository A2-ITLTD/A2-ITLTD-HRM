"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Edit2, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  PageHeader,
  Textarea,
} from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL;

const emptyForm = {
  title: "",
  shift: "",
  deadline: "",
  location: "",
  employmentType: "Full-time",
  description: "",
  salary: "",
  benefits: "",
  responsibilities: "",
  requirements: "",
  order: 0,
  isActive: true,
};

export default function CareerJobsPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/jobs/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to load jobs");
      const data = await response.json();
      setJobs(Array.isArray(data.jobs) ? data.jobs : []);
    } catch (error) {
      toast.error("Could not load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAdmin, isModerator]);

  const setField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, order: jobs.length + 1 });
    setShowForm(true);
  };

  const openEdit = (job) => {
    setEditing(job);
    setForm({
      title: job.title || "",
      shift: job.shift || "",
      deadline: job.deadline || "",
      location: job.location || "",
      employmentType: job.employmentType || "Full-time",
      description: job.description || "",
      salary: job.salary || "",
      benefits: (job.benefits || []).join("\n"),
      responsibilities: (job.responsibilities || []).join("\n"),
      requirements: (job.requirements || []).join("\n"),
      order: Number(job.order || 0),
      isActive: job.isActive !== false,
    });
    setShowForm(true);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch(
        editing ? `${API}/api/jobs/${editing._id}` : `${API}/api/jobs`,
        {
          method: editing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...form,
            order: Number(form.order) || 0,
          }),
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save the job.");
      toast.success(editing ? "Job updated." : "Job created.");
      setShowForm(false);
      setEditing(null);
      setForm(emptyForm);
      await load();
    } catch (error) {
      toast.error(error.message || "Could not save the job.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (job) => {
    try {
      const response = await fetch(`${API}/api/jobs/${job._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !job.isActive }),
      });
      if (!response.ok) throw new Error("Failed to update");
      toast.success(job.isActive ? "Job closed." : "Job published.");
      await load();
    } catch (error) {
      toast.error("Could not update the job.");
    }
  };

  const handleDelete = async (job) => {
    if (!window.confirm(`Delete ${job.title}?`)) return;
    try {
      const response = await fetch(`${API}/api/jobs/${job._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete");
      toast.success("Job deleted.");
      await load();
    } catch (error) {
      toast.error("Could not delete the job.");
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
        breadcrumb={["Dashboard", "Career", "Jobs"]}
        title="Career Jobs"
        description="Post and manage the open positions shown on the careers page."
        actions={
          <Button icon={Plus} onClick={openCreate}>
            New job
          </Button>
        }
      />

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        </Card>
      ) : jobs.length === 0 ? (
        <Card>
          <EmptyState
            icon={Plus}
            title="No jobs yet"
            description="Post your first open position."
            action={<Button icon={Plus} onClick={openCreate}>New job</Button>}
          />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {jobs.map((job) => (
            <Card key={job._id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">{job.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">/{job.slug}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={job.isActive ? EyeOff : Eye}
                    aria-label={job.isActive ? "Close job" : "Publish job"}
                    onClick={() => handleToggle(job)}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Edit2}
                    aria-label={`Edit ${job.title}`}
                    onClick={() => openEdit(job)}
                  />
                  {isAdmin ? (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${job.title}`}
                      onClick={() => handleDelete(job)}
                    />
                  ) : null}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone={job.isActive ? "green" : "slate"}>
                  {job.isActive ? "Open" : "Closed"}
                </Badge>
                {job.shift ? <Badge tone="slate">{job.shift}</Badge> : null}
                {job.deadline ? <Badge tone="blue">{job.deadline}</Badge> : null}
                {job.salary ? <Badge tone="green">{job.salary}</Badge> : null}
              </div>
              {job.description ? (
                <p className="mt-4 line-clamp-3 text-sm text-slate-600">
                  {job.description}
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editing ? "Edit job" : "New job"}
        description="Details are shown on the public careers page."
        className="max-w-2xl"
      >
        <form className="space-y-4" onSubmit={handleSave}>
          <Input
            id="job-title"
            label="Job title"
            value={form.title}
            onChange={(event) => setField("title", event.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="job-shift"
              label="Shift"
              value={form.shift}
              onChange={(event) => setField("shift", event.target.value)}
              placeholder="e.g. Night Shift"
            />
            <Input
              id="job-deadline"
              label="Application deadline"
              value={form.deadline}
              onChange={(event) => setField("deadline", event.target.value)}
              placeholder="e.g. 30 Nov, 2026"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="job-location"
              label="Location"
              value={form.location}
              onChange={(event) => setField("location", event.target.value)}
            />
            <Input
              id="job-type"
              label="Employment type"
              value={form.employmentType}
              onChange={(event) => setField("employmentType", event.target.value)}
            />
          </div>
          <Textarea
            id="job-description"
            label="About the role"
            rows={4}
            value={form.description}
            onChange={(event) => setField("description", event.target.value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="job-salary"
              label="Salary"
              value={form.salary}
              onChange={(event) => setField("salary", event.target.value)}
              placeholder="e.g. Negotiable or 50k–70k BDT"
            />
            <Textarea
              id="job-benefits"
              label="Benefits (one per line)"
              rows={3}
              value={form.benefits}
              onChange={(event) => setField("benefits", event.target.value)}
            />
          </div>
          <Textarea
            id="job-responsibilities"
            label="What you will do (one per line)"
            rows={4}
            value={form.responsibilities}
            onChange={(event) => setField("responsibilities", event.target.value)}
          />
          <Textarea
            id="job-requirements"
            label="What we look for (one per line)"
            rows={4}
            value={form.requirements}
            onChange={(event) => setField("requirements", event.target.value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="job-order"
              label="Display order"
              type="number"
              value={form.order}
              onChange={(event) => setField("order", event.target.value)}
            />
            <label className="flex items-end gap-2 pb-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => setField("isActive", event.target.checked)}
                className="h-4 w-4 accent-[#2563eb]"
              />
              Open on careers page
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : editing ? "Save changes" : "Create job"}
            </Button>
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
