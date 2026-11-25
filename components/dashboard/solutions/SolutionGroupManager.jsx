"use client";

import React, { useEffect, useState } from "react";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { GROUP_META } from "@/lib/solutions";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const inputClass =
  "w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

const emptyForm = {
  groupId: "",
  navTitle: "",
  title: "",
  eyebrow: "Solutions",
  headline: "",
  description: "",
  icon: "Sparkles",
  order: 0,
  isActive: true,
};

const iconOptions = Array.from(
  new Set([
    "Sparkles",
    ...Object.values(GROUP_META).map((meta) => meta.icon),
    "FaLaptopCode",
    "FaShoppingBag",
    "FaCog",
    "FaBrain",
    "FaServer",
  ]),
);

export default function SolutionGroupManager({ token }) {
  const [groups, setGroups] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/solution-groups/admin/all`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await response.json();
      setGroups(Array.isArray(data.data) ? data.data : []);
    } catch {
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const field = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const save = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      const response = await fetch(
        editingId
          ? `${API_BASE}/api/solution-groups/${editingId}`
          : `${API_BASE}/api/solution-groups`,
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
      if (!response.ok) throw new Error(data.message || "Failed to save");
      setStatus("Saved.");
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await load();
    } catch (error) {
      setStatus(error.message || "Failed to save");
    }
  };

  const edit = (group) => {
    setForm({
      groupId: group.groupId || "",
      navTitle: group.navTitle || "",
      title: group.title || "",
      eyebrow: group.eyebrow || "Solutions",
      headline: group.headline || "",
      description: group.description || "",
      icon: group.icon || "Sparkles",
      order: Number(group.order || 0),
      isActive: group.isActive !== false,
    });
    setEditingId(group._id);
    setShowForm(true);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this group?")) return;
    try {
      const response = await fetch(`${API_BASE}/api/solution-groups/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to delete");
      }
      await load();
    } catch (error) {
      setStatus(error.message || "Failed to delete");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Solution groups</h2>
          <p className="text-sm text-slate-600">
            Group headings and copy shown on the solutions page and navbar.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ ...emptyForm, order: groups.length + 1 });
            setEditingId(null);
            setShowForm((value) => !value);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0066ff] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" /> Add group
        </button>
      </div>

      {status && <p className="text-sm text-blue-700">{status}</p>}

      {showForm && (
        <form
          onSubmit={save}
          className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
        >
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Group ID</span>
            <input
              value={form.groupId}
              onChange={(event) => field("groupId", event.target.value)}
              disabled={Boolean(editingId)}
              className={inputClass}
              placeholder="e.g. digital-platforms"
              required={!editingId}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Navbar title</span>
            <input
              value={form.navTitle}
              onChange={(event) => field("navTitle", event.target.value)}
              className={inputClass}
              placeholder="DIGITAL PLATFORMS"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Group title</span>
            <input
              value={form.title}
              onChange={(event) => field("title", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Eyebrow</span>
            <input
              value={form.eyebrow}
              onChange={(event) => field("eyebrow", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Headline</span>
            <input
              value={form.headline}
              onChange={(event) => field("headline", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Description</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => field("description", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Icon</span>
            <select
              value={form.icon}
              onChange={(event) => field("icon", event.target.value)}
              className={inputClass}
            >
              {iconOptions.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Order</span>
            <input
              type="number"
              value={form.order}
              onChange={(event) => field("order", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => field("isActive", event.target.checked)}
              className="h-4 w-4 accent-[#2563eb]"
            />
            Active
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-[#0066ff] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save group
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading…</p>
      ) : (
        <div className="space-y-3">
          {groups.map((group) => (
            <div
              key={group._id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-slate-900">
                  {group.title || group.groupId}
                </p>
                <p className="text-xs text-slate-500">
                  {group.groupId} · {group.navTitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  Order {group.order}
                </span>
                {group.isActive ? (
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                    Active
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    Hidden
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => edit(group)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                  aria-label={`Edit ${group.groupId}`}
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(group._id)}
                  className="rounded-lg border border-red-100 bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  aria-label={`Delete ${group.groupId}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
