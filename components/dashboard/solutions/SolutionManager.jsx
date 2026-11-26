"use client";

import React, { useEffect, useState } from "react";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { GROUP_META, SOLUTION_ICONS_BY_KEY, fallbackSolutionItems } from "@/lib/solutions";
import { Modal } from "@/components/dashboard/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const emptyForm = {
  groupId: "digital-platforms",
  title: "",
  key: "",
  description: "",
  icon: "Sparkles",
  path: "/contact",
  ctaLabel: "",
  order: 0,
  isActive: true,
};

const inputClass =
  "w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

export default function SolutionManager({ token }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/solutions/admin/all`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await response.json();
      setItems(Array.isArray(data.solutions) ? data.solutions : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const save = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      const response = await fetch(
        editingId ? `${API_BASE}/api/solutions/${editingId}` : `${API_BASE}/api/solutions`,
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

  const edit = (item) => {
    setForm({
      groupId: item.groupId || "digital-platforms",
      title: item.title || "",
      key: item.key || slugify(item.title || ""),
      description: item.description || "",
      icon: item.icon || "Sparkles",
      path: item.path || "",
      ctaLabel: item.ctaLabel || "",
      order: Number(item.order || 0),
      isActive: item.isActive !== false,
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this solution?")) return;
    try {
      await fetch(`${API_BASE}/api/solutions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      await load();
    } catch {
      setStatus("Failed to delete");
    }
  };

  const seedDefaults = async () => {
    try {
      for (const item of fallbackSolutionItems()) {
        await fetch(`${API_BASE}/api/solutions`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(item),
        });
      }
      await load();
    } catch {
      setStatus("Failed to load defaults");
    }
  };

  const field = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Solution cards</h2>
          <p className="text-sm text-slate-600">Add and manage the solutions shown on the public solutions page.</p>
        </div>
        <div className="flex gap-2">
          {items.length === 0 && (
            <button
              type="button"
              onClick={seedDefaults}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Load default solutions
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm((value) => !value);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0066ff] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" /> Add solution
          </button>
        </div>
      </div>

      {status && <p className="text-sm text-blue-700">{status}</p>}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit solution" : "Add solution"}
        description="Update the card shown on the solutions page."
        className="max-w-2xl"
      >
        <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Group</span>
            <select value={form.groupId} onChange={(e) => field("groupId", e.target.value)} className={inputClass}>
              {Object.keys(GROUP_META).map((id) => (
                <option key={id} value={id}>{GROUP_META[id].title}</option>
              ))}
              {!GROUP_META[form.groupId] && <option value={form.groupId}>{form.groupId}</option>}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Custom group ID (optional)</span>
            <input value={form.groupId} onChange={(e) => field("groupId", e.target.value)} className={inputClass} placeholder="e.g. digital-platforms" />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Title</span>
            <input
              required
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm((current) => ({
                  ...current,
                  title,
                  key:
                    !current.key || current.key === slugify(current.title)
                      ? slugify(title)
                      : current.key,
                }));
              }}
              className={inputClass}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Anchor key</span>
            <input
              value={form.key}
              onChange={(e) => field("key", slugify(e.target.value))}
              className={inputClass}
              placeholder="auto-from-title"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Navbar link: /solutions/#{form.key || "auto-from-title"}
            </span>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Icon</span>
            <select value={form.icon} onChange={(e) => field("icon", e.target.value)} className={inputClass}>
              {[...new Set(["Sparkles", ...Object.keys(SOLUTION_ICONS_BY_KEY)])].map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
              {!SOLUTION_ICONS_BY_KEY[form.icon] && form.icon !== "Sparkles" && (
                <option value={form.icon}>{form.icon}</option>
              )}
            </select>
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Description</span>
            <textarea rows={2} value={form.description} onChange={(e) => field("description", e.target.value)} className={inputClass} />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Link path</span>
            <input value={form.path} onChange={(e) => field("path", e.target.value)} className={inputClass} placeholder="/services/... or /contact?solution=..." />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Button label (optional)</span>
            <input value={form.ctaLabel} onChange={(e) => field("ctaLabel", e.target.value)} className={inputClass} />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Order</span>
            <input type="number" value={form.order} onChange={(e) => field("order", Number(e.target.value))} className={inputClass} />
          </label>
          <label className="flex items-center gap-2 self-end text-sm text-slate-700">
            <input type="checkbox" checked={form.isActive} onChange={(e) => field("isActive", e.target.checked)} />
            Active
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="rounded-lg bg-[#0066ff] px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700">
              {editingId ? "Update solution" : "Create solution"}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-slate-200 px-5 py-2 text-sm text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {loading ? (
        <p className="text-sm text-slate-500">Loading…</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item._id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="min-w-0">
                <p className="font-semibold text-slate-900">{item.title}</p>
                <p className="truncate text-xs text-slate-500">{item.groupId} · {item.path || "no link"}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {item.isActive === false && <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-600">Hidden</span>}
                <button onClick={() => edit(item)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Edit"><Edit2 className="h-4 w-4" /></button>
                <button onClick={() => remove(item._id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" title="Delete"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              No solutions yet. Add one or load the defaults.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
