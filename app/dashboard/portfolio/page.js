"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  FolderPlus,
  GripVertical,
  Pencil,
  Plus,
  Search,
  Star,
  StarOff,
  Trash2,
  X,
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
  Textarea,
} from "@/components/dashboard/ui";
import ImageUploadFactory from "../components/forms/ImageUploadFactory";

const API = process.env.NEXT_PUBLIC_API_URL;
const FEATURED_LIMIT = 5;
const emptyHighlights = () => [
  { label: "", value: "" },
  { label: "", value: "" },
  { label: "", value: "" },
  { label: "", value: "" },
];

const EMPTY_FORM = {
  title: "",
  description: "",
  category: [],
  image: "",
  link: "",
  client: "",
  technologies: "",
  duration: "",
  teamSize: "",
  role: "",
  challenge: "",
  solution: "",
  result: "",
  features: "",
  metrics: "",
  featured: false,
  featuredOrder: 0,
  homeImage: "",
  imageAlt: "",
  homeCategory: "",
  homeDetail: "",
  highlights: emptyHighlights(),
};

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15";

export default function PortfolioPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [portfolios, setPortfolios] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);
  const [savingFeatured, setSavingFeatured] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [detailedMode, setDetailedMode] = useState(true);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDisplay, setNewCategoryDisplay] = useState("");
  const [formData, setFormData] = useState(EMPTY_FORM);

  const fetchPortfolios = useCallback(async () => {
    try {
      setLoading(true);
      const url = isAdmin
        ? `${API}/api/portfolio/admin/all`
        : `${API}/api/portfolio`;
      const opts = isAdmin
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};
      const response = await fetch(url, opts);

      if (!response.ok) throw new Error("Failed to load portfolio");

      const data = await response.json();
      setPortfolios(data.portfolios || []);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      toast.error("Could not load portfolio items.");
    } finally {
      setLoading(false);
    }
  }, [token, isAdmin]);

  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const response = await fetch(`${API}/api/portfolio-categories`);
      if (!response.ok) return;

      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Could not load categories.");
    } finally {
      setLoadingCategories(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    if (token) fetchPortfolios();
  }, [fetchPortfolios, token]);

  const setField = (field, value) =>
    setFormData((current) => ({ ...current, [field]: value }));

  const closeForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setFormData(EMPTY_FORM);
  };

  const openCreate = () => {
    setEditingItem(null);
    setDetailedMode(true);
    setFormData(EMPTY_FORM);
    setShowCategoryManager(false);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setDetailedMode(true);
    setFormData({
      title: item.title || "",
      description: item.description || "",
      category: item.category || [],
      image: item.image || "",
      link: item.link || "",
      client: item.client || "",
      technologies: item.technologies?.join(", ") || "",
      duration: item.duration || "",
      teamSize: item.teamSize || "",
      role: item.role || "",
      challenge: item.challenge || "",
      solution: item.solution || "",
      result: item.result || "",
      features: item.features?.join("\n") || "",
      metrics:
        item.metrics?.map((metric) => `${metric.value}|${metric.label}`).join("\n") ||
        "",
      featured: Boolean(item.featured),
      featuredOrder: item.featuredOrder || 0,
      homeImage: item.homeImage || "",
      imageAlt: item.imageAlt || "",
      homeCategory: item.homeCategory || "",
      homeDetail: item.homeDetail || "",
      highlights: emptyHighlights().map(
        (slot, index) => item.highlights?.[index] || slot,
      ),
    });
    setShowCategoryManager(false);
    setShowForm(true);
  };

  const handleAddCategory = async () => {
    const name = (newCategoryName || "").trim();
    const displayName = (newCategoryDisplay || "").trim();

    if (!name || !displayName) {
      toast.error("Provide both a category name and a display name.");
      return;
    }

    try {
      const response = await fetch(`${API}/api/portfolio-categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, displayName }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not add the category.");
        return;
      }

      setNewCategoryName("");
      setNewCategoryDisplay("");
      toast.success("Category added.");
      await fetchCategories();
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error("Could not add the category.");
    }
  };

  const handleDeleteCategory = async (name) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      const response = await fetch(
        `${API}/api/portfolio-categories/${encodeURIComponent(name)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!response.ok) {
        toast.error("Could not delete the category.");
        return;
      }

      setFormData((current) => ({
        ...current,
        category: current.category.filter((value) => value !== name),
      }));
      toast.success("Category deleted.");
      await fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Could not delete the category.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    const highlights = formData.highlights
      .filter((entry) => entry.label.trim() || entry.value.trim())
      .map((entry) => ({
        label: entry.label.trim(),
        value: entry.value.trim(),
      }));

    const features = formData.features
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);
    const metrics = formData.metrics
      .split("\n")
      .map((line) => {
        const [value, label] = line.split("|").map((part) => part.trim());
        return value && label ? { value, label } : null;
      })
      .filter(Boolean);

    try {
      const response = await fetch(
        editingItem
          ? `${API}/api/portfolio/${editingItem._id}`
          : `${API}/api/portfolio`,
        {
          method: editingItem ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            highlights,
            technologies: formData.technologies
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean),
            features,
            metrics,
          }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not save the portfolio item.");
        return;
      }

      toast.success(editingItem ? "Project updated." : "Project created.");
      closeForm();
      await fetchPortfolios();
    } catch (error) {
      console.error("Error saving portfolio:", error);
      toast.error("Could not save the portfolio item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this portfolio item?")) return;

    try {
      const response = await fetch(`${API}/api/portfolio/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        toast.error("Could not delete the item.");
        return;
      }

      setPortfolios((current) =>
        current.filter((item) => item._id !== id),
      );
      toast.success("Portfolio item deleted.");
    } catch (error) {
      console.error("Error deleting portfolio:", error);
      toast.error("Could not delete the item.");
    }
  };

  const featuredItems = portfolios
    .filter((item) => item.featured)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));

  const patchPortfolio = async (id, patch, successMessage) => {
    setSavingFeatured(true);
    try {
      const response = await fetch(`${API}/api/portfolio/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(patch),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not update the item.");
        return false;
      }

      toast.success(successMessage);
      await fetchPortfolios();
      return true;
    } catch (error) {
      console.error("Error updating portfolio item:", error);
      toast.error("Could not update the item.");
      return false;
    } finally {
      setSavingFeatured(false);
    }
  };

  const toggleFeatured = (item) => {
    if (!item.featured && featuredItems.length >= FEATURED_LIMIT) {
      toast.error(
        `Only ${FEATURED_LIMIT} projects can be featured on the homepage.`,
      );
      return;
    }

    const enabling = !item.featured;
    patchPortfolio(
      item._id,
      {
        featured: enabling,
        homeCategory: item.homeCategory || item.category?.[0] || "",
        homeDetail: item.homeDetail || item.description || "",
        homeImage: item.homeImage || item.image || "",
        imageAlt: item.imageAlt || item.title || "",
      },
      enabling ? "Added to homepage." : "Removed from homepage.",
    );
  };

  const moveFeatured = async (id, direction) => {
    const index = featuredItems.findIndex((item) => item._id === id);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= featuredItems.length) return;

    const orderedIds = featuredItems.map((item) => item._id);
    [orderedIds[index], orderedIds[target]] = [
      orderedIds[target],
      orderedIds[index],
    ];

    setSavingFeatured(true);
    try {
      const response = await fetch(`${API}/api/portfolio/featured/order`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderedIds }),
      });
      if (!response.ok) throw new Error("Reorder failed");
      toast.success("Homepage order saved.");
      await fetchPortfolios();
    } catch (error) {
      console.error("Error saving featured order:", error);
      toast.error("Could not save the homepage order.");
    } finally {
      setSavingFeatured(false);
    }
  };

  const isReorderEnabled = searchQuery.trim() === "";

  const persistOrder = async (orderedList) => {
    setSavingOrder(true);
    try {
      const response = await fetch(`${API}/api/portfolio/reorder`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderedIds: orderedList.map((item) => item._id) }),
      });
      if (!response.ok) throw new Error("Reorder failed");
      toast.success("Portfolio order saved.");
    } catch (error) {
      console.error("Error saving order:", error);
      toast.error("Could not save the new order.");
      await fetchPortfolios();
    } finally {
      setSavingOrder(false);
    }
  };

  const handleDragStart = (index) => {
    if (isReorderEnabled) setDragIndex(index);
  };

  const handleDragEnterItem = (index) => {
    if (!isReorderEnabled || dragIndex === null || dragIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (dropIndex) => {
    if (!isReorderEnabled || dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    const updated = [...portfolios];
    const [moved] = updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, moved);

    setPortfolios(updated);
    setDragIndex(null);
    setDragOverIndex(null);
    persistOrder(updated);
  };

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <EmptyState
          icon={BriefcaseBusiness}
          title="Access denied"
          description="Admin or moderator only."
        />
      </Card>
    );
  }

  const filteredPortfolios = portfolios.filter((item) =>
    (item.title || "").toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Content", "Portfolio"]}
        title="Portfolio"
        description="Manage the case studies shown on the public portfolio page."
        actions={
          <>
            <Button
              variant="secondary"
              icon={FolderPlus}
              onClick={() => setShowCategoryManager(true)}
            >
              Categories
            </Button>
            <Button icon={Plus} onClick={openCreate}>
              Add project
            </Button>
          </>
        }
      />

      <Modal
        open={showCategoryManager}
        onClose={() => setShowCategoryManager(false)}
        title="Portfolio categories"
        description="Create categories for filtering projects on the public page."
      >
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-3 text-sm font-semibold text-slate-900">
              Add a category
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                id="category-name"
                label="Category name"
                value={newCategoryName}
                onChange={(event) => setNewCategoryName(event.target.value)}
                placeholder="e.g. saas-projects"
              />
              <Input
                id="category-display"
                label="Display name"
                value={newCategoryDisplay}
                onChange={(event) => setNewCategoryDisplay(event.target.value)}
                placeholder="e.g. SaaS Projects"
              />
            </div>
            <Button className="mt-3" onClick={handleAddCategory}>
              Create category
            </Button>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">
                Existing categories
              </p>
              <Badge tone="slate">{categories.length} total</Badge>
            </div>
            {loadingCategories ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Loading…
              </p>
            ) : categories.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {categories.map((category) => (
                  <div
                    key={category._id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {category.displayName}
                      </p>
                      <p className="truncate font-mono text-xs text-slate-500">
                        {category.name}
                      </p>
                    </div>
                    {isAdmin ? (
                      <Button
                        variant="danger"
                        size="sm"
                        icon={Trash2}
                        aria-label={`Delete ${category.name}`}
                        onClick={() => handleDeleteCategory(category.name)}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">
                No categories yet.
              </p>
            )}
          </div>
        </div>
      </Modal>

      <Modal
        open={showForm}
        onClose={closeForm}
        title={editingItem ? "Edit project" : "New portfolio project"}
        description="Add the essentials, then switch to detailed fields when needed."
      >
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="flex justify-end">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setDetailedMode((value) => !value)}
            >
              {detailedMode ? "Simple mode" : "Detailed mode"}
            </Button>
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-900">
              Basic information
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="portfolio-title"
                label="Project title"
                value={formData.title}
                onChange={(event) => setField("title", event.target.value)}
                placeholder="E-Commerce Platform"
                required
              />
              <Input
                id="portfolio-client"
                label="Client"
                value={formData.client}
                onChange={(event) => setField("client", event.target.value)}
                placeholder="ABC Corporation"
              />
            </div>
            <Textarea
              id="portfolio-description"
              label="Description"
              rows={3}
              value={formData.description}
              onChange={(event) => setField("description", event.target.value)}
              placeholder="Brief description of the project..."
              required
            />
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-900">
              Categories & technologies
            </p>
            <div className="flex min-h-10 flex-wrap gap-2">
              {formData.category.length ? (
                formData.category.map((category) => (
                  <Badge key={category} tone="blue" className="gap-1.5">
                    {category}
                    <button
                      type="button"
                      aria-label={`Remove ${category}`}
                      onClick={() =>
                        setField(
                          "category",
                          formData.category.filter((value) => value !== category),
                        )
                      }
                      className="text-blue-400 hover:text-blue-700"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-slate-500">
                  No categories selected.
                </span>
              )}
            </div>
            <div className="grid max-h-44 gap-2 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">
              {categories.map((category) => {
                const selected = formData.category.includes(category.displayName);
                return (
                  <button
                    key={category._id}
                    type="button"
                    onClick={() =>
                      setField(
                        "category",
                        selected
                          ? formData.category.filter(
                              (value) => value !== category.displayName,
                            )
                          : [...formData.category, category.displayName],
                      )
                    }
                    className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                      selected
                        ? "bg-[#2563eb] text-white"
                        : "border border-slate-300 bg-white text-slate-700 hover:border-[#2563eb]"
                    }`}
                  >
                    {category.displayName}
                  </button>
                );
              })}
            </div>
            <Textarea
              id="portfolio-technologies"
              label="Technologies (comma separated)"
              rows={2}
              value={formData.technologies}
              onChange={(event) => setField("technologies", event.target.value)}
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-900">Media & links</p>
            <ImageUploadFactory
              type="portfolio"
              label="Project image"
              currentImage={formData.image}
              onImageUploaded={(url) => setField("image", url || "")}
            />
            <Input
              id="portfolio-link"
              label="Live URL"
              type="url"
              value={formData.link}
              onChange={(event) => setField("link", event.target.value)}
              placeholder="https://example.com"
            />
          </div>

          <div className="space-y-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(event) => setField("featured", event.target.checked)}
                className="h-4 w-4 accent-[#2563eb]"
              />
              Feature on homepage
            </label>

            {formData.featured ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    id="home-category"
                    label="Short category label"
                    value={formData.homeCategory}
                    onChange={(event) =>
                      setField("homeCategory", event.target.value)
                    }
                    placeholder="Premium eCommerce"
                  />
                  <Input
                    id="home-alt"
                    label="Image alt text"
                    value={formData.imageAlt}
                    onChange={(event) => setField("imageAlt", event.target.value)}
                    placeholder="Project showcase"
                  />
                </div>
                <Input
                  id="home-image"
                  label="Homepage image URL (leave blank to use project image)"
                  value={formData.homeImage}
                  onChange={(event) => setField("homeImage", event.target.value)}
                  placeholder="/showcase.png or https://..."
                />
                <Textarea
                  id="home-detail"
                  label="Homepage description"
                  rows={2}
                  value={formData.homeDetail}
                  onChange={(event) => setField("homeDetail", event.target.value)}
                  placeholder="Short line shown under the title"
                />
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Highlights (up to 4)
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {formData.highlights.map((slot, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          aria-label={`Highlight ${index + 1} label`}
                          placeholder="Label"
                          value={slot.label}
                          onChange={(event) => {
                            const next = [...formData.highlights];
                            next[index] = { ...slot, label: event.target.value };
                            setField("highlights", next);
                          }}
                        />
                        <Input
                          aria-label={`Highlight ${index + 1} value`}
                          placeholder="Value"
                          value={slot.value}
                          onChange={(event) => {
                            const next = [...formData.highlights];
                            next[index] = { ...slot, value: event.target.value };
                            setField("highlights", next);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </div>

          {detailedMode ? (
            <>
              <div className="space-y-4 rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Project details
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Input
                    id="portfolio-duration"
                    label="Duration"
                    value={formData.duration}
                    onChange={(event) => setField("duration", event.target.value)}
                    placeholder="3 months"
                  />
                  <Input
                    id="portfolio-team"
                    label="Team size"
                    value={formData.teamSize}
                    onChange={(event) => setField("teamSize", event.target.value)}
                    placeholder="4 developers"
                  />
                  <Input
                    id="portfolio-role"
                    label="Your role"
                    value={formData.role}
                    onChange={(event) => setField("role", event.target.value)}
                    placeholder="Lead Developer"
                  />
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Project narrative
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Textarea
                    id="portfolio-challenge"
                    label="Challenge"
                    rows={3}
                    value={formData.challenge}
                    onChange={(event) => setField("challenge", event.target.value)}
                    placeholder="What was the main challenge?"
                  />
                  <Textarea
                    id="portfolio-solution"
                    label="Solution"
                    rows={3}
                    value={formData.solution}
                    onChange={(event) => setField("solution", event.target.value)}
                    placeholder="How did you solve it?"
                  />
                  <Textarea
                    id="portfolio-result"
                    label="Result"
                    rows={3}
                    value={formData.result}
                    onChange={(event) => setField("result", event.target.value)}
                    placeholder="What was the outcome?"
                  />
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Features & metrics
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Textarea
                    id="portfolio-features"
                    label="Features (one per line)"
                    rows={4}
                    value={formData.features}
                    onChange={(event) => setField("features", event.target.value)}
                    placeholder="Real-time notifications"
                  />
                  <Textarea
                    id="portfolio-metrics"
                    label="Metrics (value|label per line)"
                    rows={4}
                    value={formData.metrics}
                    onChange={(event) => setField("metrics", event.target.value)}
                    placeholder={"10K+|Users\n99.9%|Uptime"}
                  />
                </div>
              </div>
            </>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : editingItem ? "Save changes" : "Create project"}
            </Button>
            <Button type="button" variant="secondary" onClick={closeForm}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Card
        title="Homepage featured"
        description="These projects appear in the 'Work we're proud of' section on the homepage, in this order."
        actions={
          <Badge
            tone={
              featuredItems.length === FEATURED_LIMIT ? "green" : "amber"
            }
          >
            {featuredItems.length}/{FEATURED_LIMIT} selected
          </Badge>
        }
      >
        {featuredItems.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No featured projects yet. Use the star on a card or the checkbox in
            the form.
          </p>
        ) : (
          <div className="space-y-2">
            {featuredItems.map((item, index) => (
              <div
                key={item._id}
                className="flex items-center gap-3 rounded-lg border border-slate-200 p-2"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-semibold text-[#2563eb]">
                  {index + 1}
                </span>
                {item.homeImage || item.image ? (
                  <img
                    src={item.homeImage || item.image}
                    alt=""
                    className="h-9 w-14 shrink-0 rounded object-cover"
                  />
                ) : null}
                <p className="min-w-0 flex-1 truncate text-sm font-medium text-slate-900">
                  {item.title}
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={ChevronUp}
                  aria-label={`Move ${item.title} up`}
                  disabled={index === 0 || savingFeatured}
                  onClick={() => moveFeatured(item._id, -1)}
                />
                <Button
                  variant="secondary"
                  size="sm"
                  icon={ChevronDown}
                  aria-label={`Move ${item.title} down`}
                  disabled={
                    index === featuredItems.length - 1 || savingFeatured
                  }
                  onClick={() => moveFeatured(item._id, 1)}
                />
                <Button
                  variant="danger"
                  size="sm"
                  icon={StarOff}
                  aria-label={`Remove ${item.title} from homepage`}
                  disabled={savingFeatured}
                  onClick={() => toggleFeatured(item)}
                />
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title="All portfolio items"
        description="Drag a card to change the order shown on the public portfolio."
        actions={<Badge tone="slate">{portfolios.length} total</Badge>}
      >
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            id="portfolio-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects..."
            className="pl-9"
          />
        </div>

        {isReorderEnabled && filteredPortfolios.length > 1 ? (
          <p className="mb-4 flex items-center gap-2 text-xs text-slate-500">
            <GripVertical className="h-4 w-4" />
            Drag to reorder.
            {savingOrder ? (
              <span className="font-medium text-[#2563eb]">Saving…</span>
            ) : null}
          </p>
        ) : null}

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : filteredPortfolios.length === 0 ? (
          <EmptyState
            icon={BriefcaseBusiness}
            title={portfolios.length ? "No matching projects" : "No portfolio items yet"}
            description={
              portfolios.length
                ? "Try a different search term."
                : "Add your first project to start the portfolio."
            }
            action={
              portfolios.length ? undefined : (
                <Button icon={Plus} onClick={openCreate}>
                  Add project
                </Button>
              )
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPortfolios.map((item, index) => (
              <div
                key={item._id}
                draggable={isReorderEnabled}
                onDragStart={() => handleDragStart(index)}
                onDragEnter={() => handleDragEnterItem(index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => handleDrop(index)}
                onDragEnd={() => {
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md ${
                  dragOverIndex === index
                    ? "border-[#2563eb] ring-2 ring-blue-500/20"
                    : "border-slate-200"
                } ${dragIndex === index ? "opacity-40" : ""} ${
                  isReorderEnabled ? "cursor-move" : ""
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-100 sm:h-44">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <BriefcaseBusiness className="h-8 w-8" />
                    </div>
                  )}
                  {isReorderEnabled ? (
                    <span className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-slate-900/70 px-2 py-1 text-xs font-semibold text-white">
                      <GripVertical className="h-3.5 w-3.5" />
                      {index + 1}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-2 min-h-[2.75rem] font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-3 flex min-h-[2.75rem] flex-wrap content-start gap-1.5">
                    {item.category?.length ? (
                      <>
                        {item.category.slice(0, 2).map((category) => (
                          <Badge key={category} tone="slate">
                            {category}
                          </Badge>
                        ))}
                        {item.category.length > 2 ? (
                          <Badge tone="slate">+{item.category.length - 2}</Badge>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                  <div className="mt-auto flex justify-end gap-2 pt-3">
                    <Button
                      variant={item.featured ? "primary" : "secondary"}
                      size="sm"
                      icon={item.featured ? StarOff : Star}
                      aria-label={
                        item.featured ? "Remove from homepage" : "Add to homepage"
                      }
                      title={item.featured ? "On homepage" : "Add to homepage"}
                      disabled={savingFeatured}
                      onClick={() => toggleFeatured(item)}
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Pencil}
                      aria-label={`Edit ${item.title}`}
                      onClick={() => openEdit(item)}
                    />
                    {isAdmin ? (
                      <Button
                        variant="danger"
                        size="sm"
                        icon={Trash2}
                        aria-label={`Delete ${item.title}`}
                        onClick={() => handleDelete(item._id)}
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
