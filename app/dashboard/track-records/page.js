"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Pencil, Plus, Trash2 } from "lucide-react";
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
import {
  defaultTrackRecords,
  getDisplayValue,
  normalizeTrackRecord,
} from "@/lib/api/trackRecords";

const API = process.env.NEXT_PUBLIC_API_URL;
const PLACEMENTS = ["home", "about", "portfolio", "services"];

const emptyForm = () => ({
  key: "",
  label: "",
  labelOverrides: {},
  value: 0,
  suffix: "",
  order: 0,
  isActive: true,
  countUp: true,
  duration: 2.2,
  placements: ["home", "about", "portfolio", "services"],
});

export default function TrackRecordsPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [showForm, setShowForm] = useState(false);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API}/api/track-records/admin/all`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.ok) {
        const data = await response.json();
        setRecords((data.records || []).map(normalizeTrackRecord));
      } else {
        toast.error("Could not load track records.");
      }
    } catch (error) {
      console.error("Error fetching track records:", error);
      toast.error("Could not load track records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin || isModerator) loadRecords();
  }, [token, isAdmin, isModerator]);

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <EmptyState
          title="Access denied"
          description="Admin or moderator only."
        />
      </Card>
    );
  }

  const setField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setShowForm(true);
  };

  const openEdit = (record) => {
    setEditingId(record._id || record.id);
    setForm({
      key: record.key,
      label: record.label,
      labelOverrides: record.labelOverrides || {},
      value: record.value,
      suffix: record.suffix,
      order: record.order,
      isActive: record.isActive,
      countUp: record.countUp,
      duration: record.duration,
      placements: record.placements,
    });
    setShowForm(true);
  };

  const togglePlacement = (placement) =>
    setForm((current) => ({
      ...current,
      placements: current.placements.includes(placement)
        ? current.placements.filter((item) => item !== placement)
        : [...current.placements, placement],
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      const response = await fetch(
        editingId
          ? `${API}/api/track-records/${editingId}`
          : `${API}/api/track-records`,
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        },
      );
      const data = await response.json();
      if (!response.ok || !data.success) {
        toast.error(data.message || "Could not save the track record.");
        return;
      }
      toast.success(
        editingId ? "Track record updated." : "Track record created.",
      );
      setShowForm(false);
      await loadRecords();
    } catch (error) {
      console.error("Error saving track record:", error);
      toast.error("Could not save the track record.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this track record?")) return;
    try {
      const response = await fetch(`${API}/api/track-records/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        toast.success("Track record deleted.");
        await loadRecords();
      } else toast.error("Could not delete the track record.");
    } catch (error) {
      console.error("Error deleting track record:", error);
      toast.error("Could not delete the track record.");
    }
  };

  const handleSeedDefaults = async () => {
    setSaving(true);
    try {
      for (const record of defaultTrackRecords()) {
        await fetch(`${API}/api/track-records`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(record),
        });
      }
      toast.success("Default records added.");
      await loadRecords();
    } catch (error) {
      console.error("Error adding default records:", error);
      toast.error("Could not add default records.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Site", "Track Records"]}
        title="Track Records"
        description="One place for the numbers shown across your public pages."
        actions={
          <>
            {records.length === 0 ? (
              <Button variant="secondary" icon={Plus} onClick={handleSeedDefaults}>
                Load defaults
              </Button>
            ) : null}
            <Button icon={Plus} onClick={openCreate}>
              New record
            </Button>
          </>
        }
      />

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit track record" : "New track record"}
        description="Set the value once; choose where it should appear."
      >
        <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Input
                id="record-label"
                label="Label"
                value={form.label}
                onChange={(event) => setField("label", event.target.value)}
                placeholder="Years of experience"
                required
              />
              <Input
                id="record-key"
                label="Key"
                value={form.key}
                onChange={(event) => setField("key", event.target.value)}
                placeholder="yearsOfExperience"
                required
              />
              <Input
                id="record-value"
                label="Value"
                type="number"
                value={form.value}
                onChange={(event) => setField("value", Number(event.target.value))}
              />
              <Input
                id="record-order"
                label="Order"
                type="number"
                value={form.order}
                onChange={(event) => setField("order", Number(event.target.value))}
              />
              <Input
                id="record-suffix"
                label="Suffix"
                value={form.suffix}
                onChange={(event) => setField("suffix", event.target.value)}
                placeholder="e.g. +"
              />
              <Input
                id="record-duration"
                label="Count duration (s)"
                type="number"
                step="0.1"
                value={form.duration}
                onChange={(event) =>
                  setField("duration", Number(event.target.value))
                }
              />
              <Input
                id="record-portfolio-label"
                label="Portfolio label override"
                value={form.labelOverrides.portfolio || ""}
                onChange={(event) =>
                  setField("labelOverrides", {
                    ...form.labelOverrides,
                    portfolio: event.target.value,
                  })
                }
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">
                Show on
              </p>
              <div className="flex flex-wrap gap-3">
                {PLACEMENTS.map((placement) => (
                  <label
                    key={placement}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm capitalize text-slate-600"
                  >
                    <input
                      type="checkbox"
                      checked={form.placements.includes(placement)}
                      onChange={() => togglePlacement(placement)}
                      className="h-4 w-4 accent-[#2563eb]"
                    />
                    {placement}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) => setField("isActive", event.target.checked)}
                  className="h-4 w-4 accent-[#2563eb]"
                />
                Active
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={form.countUp}
                  onChange={(event) => setField("countUp", event.target.checked)}
                  className="h-4 w-4 accent-[#2563eb]"
                />
                Animate count
              </label>
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save record"}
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
        title="All records"
        description="Edit a number here and it updates everywhere it is shown."
        bodyClassName="p-0"
      >
        {loading ? (
          <p className="px-6 py-10 text-center text-sm text-slate-500">
            Loading...
          </p>
        ) : records.length === 0 ? (
          <EmptyState
            title="No track records yet"
            description="Add a record or load the defaults to get started."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Record</th>
                  <th className="px-6 py-3 font-medium">Value</th>
                  <th className="px-6 py-3 font-medium">Shown on</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {records.map((record) => (
                  <tr key={record._id || record.key} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{record.label}</p>
                      <p className="text-xs text-slate-400">{record.key}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {getDisplayValue(record)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {record.placements.map((placement) => (
                          <Badge key={placement} tone="blue">
                            {placement}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge tone={record.isActive ? "green" : "slate"}>
                        {record.isActive ? "Active" : "Hidden"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Edit ${record.label}`}
                          icon={Pencil}
                          onClick={() => openEdit(record)}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Delete ${record.label}`}
                          icon={Trash2}
                          onClick={() => handleDelete(record._id || record.id)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
