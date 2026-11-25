"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Edit2, Package as PackageIcon, Plus, Search, Trash2 } from "lucide-react";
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
import { promotionalPackages } from "@/components/promotion/package";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

const emptyForm = {
  name: "",
  oldPrice: "",
  newPrice: "",
  badge: "",
  ribbon: "",
  highlight: false,
  color: "green",
  customColor: "",
  description: "",
  features: "",
};

const computeBadgeColor = (color) => {
  const value = String(color || "").trim();
  const hexMatch = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex.split("").map((character) => character + character).join("");
    }
    const mix = (part) =>
      Math.round(parseInt(part, 16) + (255 - parseInt(part, 16)) * 0.38)
        .toString(16)
        .padStart(2, "0");
    return `#${mix(hex.slice(0, 2))}${mix(hex.slice(2, 4))}${mix(hex.slice(4, 6))}`;
  }

  const rgbMatch = value.match(/rgba?\(([^)]+)\)/i);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(",").map((part) => part.trim());
    const mix = (part) => Math.round(Number(part || 0) + (255 - Number(part || 0)) * 0.38);
    return `rgb(${mix(parts[0])}, ${mix(parts[1])}, ${mix(parts[2])})`;
  }

  return value;
};

export default function PackagesPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [showOnHomepage, setShowOnHomepage] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const url = isAdmin
        ? `${API_BASE}/api/promotional-packages/admin/all`
        : `${API_BASE}/api/promotional-packages`;
      const response = await fetch(url, {
        headers: isAdmin ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!response.ok) throw new Error("Failed to load packages");

      const data = await response.json();
      if (Array.isArray(data.packages) && data.packages.length > 0) {
        setItems(data.packages);
      } else {
        setItems(promotionalPackages);
        await Promise.all(
          promotionalPackages.map((pkg) =>
            fetch(`${API_BASE}/api/promotional-packages`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify(pkg),
            }),
          ),
        );
      }
    } catch (error) {
      console.error("Error fetching packages:", error);
      setItems(promotionalPackages);
      toast.error("Could not load packages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAdmin, isModerator]);

  useEffect(() => {
    fetch(`${API_BASE}/api/site-settings`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data?.settings) {
          setShowOnHomepage(Boolean(data.settings.showPackagesOnHomepage));
        }
      })
      .catch(() => {});
  }, []);

  const handleHomepageToggle = async (checked) => {
    const previous = showOnHomepage;
    setShowOnHomepage(checked);
    try {
      const response = await fetch(`${API_BASE}/api/site-settings`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ showPackagesOnHomepage: checked }),
      });
      if (!response.ok) throw new Error("Failed to update setting");
      toast.success(
        checked
          ? "Packages section enabled on the homepage."
          : "Packages section hidden from the homepage.",
      );
    } catch (error) {
      setShowOnHomepage(previous);
      toast.error("Could not update the homepage setting.");
    }
  };

  const filtered = useMemo(
    () =>
      items.filter((item) =>
        String(item.name || "").toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [items, searchQuery],
  );

  const setField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    const color =
      item.color === "green" || item.color === "silver" || item.color === "gold"
        ? item.color
        : "custom";
    setForm({
      name: item.name || "",
      oldPrice: item.oldPrice || "",
      newPrice: item.newPrice || "",
      badge: item.badge || "",
      ribbon: item.ribbon || "",
      highlight: Boolean(item.highlight),
      color,
      customColor: color === "custom" ? item.color || "" : "",
      description: item.description || "",
      features: (item.features || []).join("\n"),
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        color:
          form.color === "custom"
            ? form.customColor.trim() || "custom"
            : form.color,
        badgeColor: computeBadgeColor(
          form.color === "custom" ? form.customColor : form.color,
        ),
        features: form.features
          .split("\n")
          .map((feature) => feature.trim())
          .filter(Boolean),
        id: editing ? editing.id : Date.now(),
      };

      const response = await fetch(
        editing
          ? `${API_BASE}/api/promotional-packages/${editing._id || editing.id}`
          : `${API_BASE}/api/promotional-packages`,
        {
          method: editing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) throw new Error("Could not save the package.");

      toast.success(editing ? "Package updated." : "Package created.");
      setShowForm(false);
      setEditing(null);
      setForm(emptyForm);
      await load();
    } catch (error) {
      toast.error(error.message || "Could not save the package.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this package?")) return;
    try {
      const response = await fetch(
        `${API_BASE}/api/promotional-packages/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (!response.ok) throw new Error("Could not delete the package.");
      toast.success("Package deleted.");
      await load();
    } catch (error) {
      toast.error(error.message || "Could not delete the package.");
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
        breadcrumb={["Dashboard", "Commerce", "Packages"]}
        title="Packages"
        description="Manage the promotional pricing packages shown across the site."
        actions={
          <Button icon={Plus} onClick={openCreate}>
            New package
          </Button>
        }
      />

      <Card>
        <label className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-900">Show packages on homepage</p>
            <p className="mt-0.5 text-sm text-slate-500">
              Display the packages section on the home page.
            </p>
          </div>
          <input
            type="checkbox"
            checked={showOnHomepage}
            onChange={(event) => handleHomepageToggle(event.target.checked)}
            className="h-5 w-5 accent-[#2563eb]"
          />
        </label>
      </Card>

      <Card actions={<Badge tone="slate">{items.length} total</Badge>}>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            id="package-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search packages..."
            className="pl-9"
          />
        </div>
      </Card>

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={PackageIcon}
            title={items.length ? "No matching packages" : "No packages yet"}
            description={
              items.length
                ? "Try a different search term."
                : "Create your first package to get started."
            }
            action={items.length ? undefined : <Button icon={Plus} onClick={openCreate}>New package</Button>}
          />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <Card key={item._id || item.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  {item.badge ? (
                    <Badge tone="blue" className="mt-2">
                      {item.badge}
                    </Badge>
                  ) : null}
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Edit2}
                    aria-label={`Edit ${item.name}`}
                    onClick={() => openEdit(item)}
                  />
                  {isAdmin ? (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${item.name}`}
                      onClick={() => handleDelete(item._id || item.id)}
                    />
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                {item.oldPrice ? (
                  <span className="text-sm text-slate-400 line-through">
                    {item.oldPrice}
                  </span>
                ) : null}
                <span className="text-2xl font-semibold text-blue-700">
                  {item.newPrice || "—"}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>

              {Array.isArray(item.features) && item.features.length > 0 ? (
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editing ? "Edit package" : "New package"}
        description="Set the pricing, badge and included features."
        className="max-w-2xl"
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            id="package-name"
            label="Package name"
            value={form.name}
            onChange={(event) => setField("name", event.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="package-old-price"
              label="Old price"
              value={form.oldPrice}
              onChange={(event) => setField("oldPrice", event.target.value)}
            />
            <Input
              id="package-new-price"
              label="New price"
              value={form.newPrice}
              onChange={(event) => setField("newPrice", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">Diagonal badge</p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "popular", label: "Most Popular" },
                { value: "value", label: "Best Value" },
              ].map((option) => {
                const active = form.ribbon === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setField("ribbon", active ? "" : option.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.highlight}
              onChange={(event) => setField("highlight", event.target.checked)}
              className="h-4 w-4 accent-[#2563eb]"
            />
            Highlight this package (larger card on the solutions and home pages)
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="package-badge"
              label="Badge (small pill)"
              value={form.badge}
              onChange={(event) => setField("badge", event.target.value)}
              placeholder="e.g. Eco Starter"
            />
            <label className="text-sm">
              <span className="mb-1 block font-medium text-slate-700">Colour</span>
              <select
                value={form.color}
                onChange={(event) => setField("color", event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15"
              >
                <option value="green">Green</option>
                <option value="silver">Silver</option>
                <option value="gold">Gold</option>
                <option value="custom">Custom</option>
              </select>
            </label>
          </div>
          {form.color === "custom" ? (
            <Input
              id="package-custom-color"
              label="Custom colour"
              value={form.customColor}
              onChange={(event) => setField("customColor", event.target.value)}
              placeholder="#22c55e or emerald"
            />
          ) : null}
          <Textarea
            id="package-description"
            label="Description"
            rows={3}
            value={form.description}
            onChange={(event) => setField("description", event.target.value)}
          />
          <Textarea
            id="package-features"
            label="Features (one per line)"
            rows={4}
            value={form.features}
            onChange={(event) => setField("features", event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : editing ? "Save changes" : "Create package"}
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
    </div>
  );
}
