"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { Badge, Button, Input, Textarea } from "@/components/dashboard/ui";
import {
  ServiceIcon,
  SERVICE_ICON_NAMES,
  DEFAULT_SERVICE_ICON,
} from "@/lib/serviceIcons";
import {
  buildServiceContentDefaults,
} from "@/lib/serviceContent/serviceDefaults";
import { getSectionSchema, serviceContentKey } from "@/lib/serviceContent/registry";
import { mergeContent } from "@/lib/serviceContent/useSectionContent";
import {
  fetchSectionContent,
  saveSectionContent,
} from "@/lib/api/serviceContent";
import { fetchTrackRecords } from "@/lib/api/trackRecords";
import ServiceContentFields from "@/components/dashboard/Services/ServiceContentFields";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const emptyForm = {
  title: "",
  description: "",
  icon: DEFAULT_SERVICE_ICON,
  features: "",
  category: "",
  path: "",
  color: "bg-[#0066ff]",
  image: "",
  order: 0,
  isActive: true,
  showInMenu: true,
};

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const buildUniqueSlug = (title, paths = [], currentPath = "") => {
  const base = slugify(title) || "service";
  const taken = new Set(paths.map((path) => String(path || "").trim().toLowerCase()));
  if (currentPath) taken.delete(String(currentPath).trim().toLowerCase());

  let slug = base;
  let suffix = 2;
  while (taken.has(`/services/${slug}`)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
  return `/services/${slug}`;
};

const formatCategoryLabel = (value) =>
  String(value || "")
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function ServiceForm({ service = null, onSaved, onCancel, existingPaths = [] }) {
  const router = useRouter();
  const { token, isAdmin } = useAuth();
  const isEditing = Boolean(service);

  const [formData, setFormData] = useState(() =>
    service
      ? {
          ...emptyForm,
          title: service.title || "",
          description: service.description || "",
          icon: service.icon || DEFAULT_SERVICE_ICON,
          features: (service.features || []).join("\n"),
          category: service.category || "",
          path: service.path || "",
          color: service.color || emptyForm.color,
          image: service.image || "",
          order: service.order ?? 0,
          isActive: service.isActive ?? true,
          showInMenu: service.showInMenu ?? true,
        }
      : emptyForm,
  );
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");
  const [newCategoryOrder, setNewCategoryOrder] = useState(10);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [contentEdits, setContentEdits] = useState({});
  const [trackRecords, setTrackRecords] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      isEditing
        ? fetchSectionContent(
            serviceContentKey(String(service?.path || "").replace(/^\/services\//, "")),
          )
        : Promise.resolve({}),
      fetchTrackRecords(),
    ]).then(([stored, records]) => {
      if (!active) return;
      setContentEdits(stored || {});
      setTrackRecords(Array.isArray(records) ? records : []);
    });
    return () => {
      active = false;
    };
  }, [isEditing, service?.path]);

  const setField = (field, value) =>
    setFormData((current) => ({ ...current, [field]: value }));

  const parsedFeatures = useMemo(
    () =>
      String(formData.features || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    [formData.features],
  );

  const contentKey = useMemo(
    () => serviceContentKey(String(formData.path || "").replace(/^\/services\//, "")),
    [formData.path],
  );

  const defaults = useMemo(
    () =>
      buildServiceContentDefaults(
        {
          title: formData.title,
          category: formData.category,
          description: formData.description,
          features: parsedFeatures,
          image: formData.image,
        },
        trackRecords,
      ),
    [formData.title, formData.category, formData.description, parsedFeatures, trackRecords],
  );

  const content = useMemo(
    () => mergeContent(defaults, contentEdits),
    [defaults, contentEdits],
  );

  const contentSchema = getSectionSchema(contentKey);

  const updateContent = (next) => {
    setContentEdits((prev) => {
      const merged = mergeContent(defaults, prev);
      const changes = {};
      Object.keys(next || {}).forEach((key) => {
        if (JSON.stringify(next[key]) !== JSON.stringify(merged[key])) {
          changes[key] = next[key];
        }
      });
      return { ...prev, ...changes };
    });
  };

  const fetchCategories = async () => {
    try {
      setCategoriesLoading(true);
      const response = await fetch(`${API}/api/service-categories`);
      if (!response.ok) return;
      const data = await response.json();
      const list = data.categories || [];
      setCategories(list);
      if (!isEditing && !formData.category && list.length) {
        setField("category", list[0].name);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Could not load categories.");
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const saveCategory = async () => {
    const name = (newCategory || "").trim();
    if (!name) return;

    try {
      const response = await fetch(`${API}/api/service-categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, displayName: formatCategoryLabel(name), order: Number(newCategoryOrder) || 0 }),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Could not create the category.");
        return;
      }
      setNewCategory("");
      toast.success("Category created.");
      await fetchCategories();
      setField("category", data.category.name);
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error("Could not create the category.");
    }
  };

  const handleDeleteCategory = async (categoryName) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      const response = await fetch(
        `${API}/api/service-categories/${encodeURIComponent(categoryName)}`,
        { method: "DELETE", headers: { Authorization: `Bearer ${token}` } },
      );
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Could not delete the category.");
        return;
      }
      const remaining = categories.filter((item) => item.name !== categoryName);
      setCategories(remaining);
      if (formData.category === categoryName) {
        setField("category", remaining[0]?.name || "");
      }
      toast.success("Category deleted.");
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Could not delete the category.");
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(`${API}/api/upload/services`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body,
      });
      const data = await response.json();
      const url = data.url || data.imageUrl || data.secure_url || data.image;
      if (!response.ok || !url) {
        toast.error(data.error || "Could not upload the image.");
        return;
      }
      setField("image", url);
      toast.success("Image uploaded.");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Could not upload the image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const path = formData.path.trim();
    if (!path.startsWith("/services/") || path.length <= "/services/".length) {
      toast.error("Path must look like /services/my-service");
      return;
    }

    const currentPath = String(service?.path || "").trim().toLowerCase();
    const pathTaken = existingPaths.some(
      (existing) =>
        String(existing || "").trim().toLowerCase() === path.trim().toLowerCase() &&
        path.trim().toLowerCase() !== currentPath,
    );
    if (pathTaken) {
      toast.error("That path is already used by another service.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(
        isEditing
          ? `${API}/api/services/${service._id}`
          : `${API}/api/services`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            path,
            features: formData.features
              .split("\n")
              .map((item) => item.trim())
              .filter(Boolean),
          }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not save the service.");
        return;
      }

      const slug = String(path).replace(/^\/services\//, "");
      try {
        await saveSectionContent(
          serviceContentKey(slug),
          mergeContent(defaults, contentEdits),
          token,
        );
      } catch (contentError) {
        console.error("Error saving page content:", contentError);
        toast.error("Service saved, but page content could not be saved.");
      }

      toast.success(isEditing ? "Service updated." : "Service created.");
      if (onSaved) onSaved();
      else router.push("/dashboard/services");
    } catch (error) {
      console.error("Error saving service:", error);
      toast.error("Could not save the service.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="service-title"
          label="Title"
          value={formData.title}
          onChange={(event) => {
            const title = event.target.value;
            setFormData((current) => ({
              ...current,
              title,
              path:
                !isEditing &&
                (!current.path || current.path === `/services/${slugify(current.title)}`)
                  ? buildUniqueSlug(title, existingPaths)
                  : current.path,
            }));
          }}
          placeholder="e.g. Web Development"
          required
        />
        <Input
          id="service-path"
          label="Path"
          value={formData.path}
          onChange={(event) => setField("path", event.target.value)}
          placeholder="/services/web-development"
          required
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={() =>
            setField("path", buildUniqueSlug(formData.title, existingPaths, service?.path))
          }
        >
          Generate path from title
        </Button>
        <p className="text-xs text-slate-500">
          Public URL is /services/&lt;slug&gt;. A brand-new page appears after a site rebuild.
        </p>
      </div>

      <Textarea
        id="service-description"
        label="Description"
        rows={3}
        value={formData.description}
        onChange={(event) => setField("description", event.target.value)}
        placeholder="Short description shown on the public site"
        required
      />

      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-900">Category</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            aria-label="Service category"
            value={formData.category}
            onChange={(event) => setField("category", event.target.value)}
            disabled={categoriesLoading}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15 sm:flex-1"
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.displayName}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="service-new-category"
            aria-label="New category name"
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            placeholder="New category name"
          />
          <Input
            id="service-new-category-order"
            aria-label="New category order"
            type="number"
            value={newCategoryOrder}
            onChange={(event) => setNewCategoryOrder(event.target.value)}
            placeholder="Order"
          />
          <Button type="button" variant="secondary" onClick={saveCategory}>
            Add category
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge key={category.name} tone="slate" className="gap-1.5">
              {category.displayName}
              {isAdmin ? (
                <button
                  type="button"
                  aria-label={`Delete ${category.name}`}
                  onClick={() => handleDeleteCategory(category.name)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-3 w-3" />
                </button>
              ) : null}
            </Badge>
          ))}
        </div>
      </div>

      <Textarea
        id="service-features"
        label="Features (one per line)"
        rows={4}
        value={formData.features}
        onChange={(event) => setField("features", event.target.value)}
        placeholder="Responsive design"
      />

      <div className="space-y-3 rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-900">Icon</p>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-12">
          {SERVICE_ICON_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-label={name}
              onClick={() => setField("icon", name)}
              className={`flex aspect-square items-center justify-center rounded-lg border text-lg transition ${
                formData.icon === name
                  ? "border-[#2563eb] bg-[#2563eb] text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
              }`}
            >
              <ServiceIcon name={name} />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-900">Cover image</p>
        <div className="flex flex-wrap items-center gap-3">
          {formData.image ? (
            <img
              src={formData.image}
              alt="Cover preview"
              className="h-16 w-16 rounded-lg border border-slate-200 object-cover"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
              <ServiceIcon name={formData.icon} />
            </span>
          )}
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
              disabled={uploading}
            />
          </label>
          {formData.image ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setField("image", "")}
            >
              Remove
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="service-order"
          label="Display order"
          type="number"
          value={formData.order}
          onChange={(event) => setField("order", Number(event.target.value))}
        />
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(event) => setField("isActive", event.target.checked)}
              className="h-4 w-4 accent-[#2563eb]"
            />
            Active (show on public site)
          </label>
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={formData.showInMenu}
              onChange={(event) => setField("showInMenu", event.target.checked)}
              className="h-4 w-4 accent-[#2563eb]"
            />
            Show in Services menu
          </label>
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-200 pt-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Page content</h3>
          <p className="mt-1 text-sm text-slate-500">
            Saved per service and shown on its public page. Changes to Title,
            Category and the right-side image above are used as defaults here.
          </p>
        </div>
        {contentSchema ? (
          <ServiceContentFields
            fields={contentSchema.fields}
            content={content}
            setContent={updateContent}
          />
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : isEditing ? "Save changes" : "Create service"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel || (() => router.push("/dashboard/services"))}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
