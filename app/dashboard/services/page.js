"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from "lucide-react";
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
import { ServiceIcon } from "@/lib/serviceIcons";
import ServiceForm from "@/components/dashboard/Services/ServiceForm";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ServicesPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      const url = isAdmin
        ? `${API}/api/services/admin/all`
        : `${API}/api/services`;
      const response = await fetch(url, {
        headers: isAdmin ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!response.ok) throw new Error("Failed to load services");
      const data = await response.json();
      setItems(data.services || []);
    } catch (error) {
      console.error("Error fetching services:", error);
      toast.error("Could not load services.");
    } finally {
      setLoading(false);
    }
  }, [token, isAdmin]);

  useEffect(() => {
    if (isAdmin || isModerator) fetchServices();
  }, [fetchServices, isAdmin, isModerator]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("action") === "create") {
      setEditing(null);
      setShowForm(true);
      return;
    }
    const editId = params.get("edit");
    if (editId) {
      const found = items.find((item) => item._id === editId);
      if (found) {
        setEditing(found);
        setShowForm(true);
      }
    }
  }, [items]);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (service) => {
    setEditing(service);
    setShowForm(true);
  };

  const handleToggleActive = async (service) => {
    try {
      const response = await fetch(`${API}/api/services/${service._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !service.isActive }),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Could not update the service.");
        return;
      }
      toast.success(service.isActive ? "Service hidden." : "Service visible.");
      await fetchServices();
    } catch (error) {
      console.error("Error updating service:", error);
      toast.error("Could not update the service.");
    }
  };

  const handleDelete = async (service) => {
    if (!window.confirm(`Delete "${service.title}"?`)) return;

    try {
      const response = await fetch(`${API}/api/services/${service._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Could not delete the service.");
        return;
      }
      toast.success("Service deleted.");
      await fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
      toast.error("Could not delete the service.");
    }
  };

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <EmptyState
          icon={EyeOff}
          title="Access denied"
          description="Admin or moderator only."
        />
      </Card>
    );
  }

  const filtered = items.filter((service) =>
    (service.title || "").toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Content", "Services"]}
        title="Services"
        description="Manage the services shown on the homepage, navbar and service pages."
        actions={
          <Button icon={Plus} onClick={openCreate}>
            New service
          </Button>
        }
      />

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editing ? "Edit service" : "New service"}
        description="Set the public details, icon, cover image and category."
        className="max-w-4xl"
      >
        <ServiceForm
          service={editing}
          existingPaths={items.map((item) => item.path)}
          onSaved={() => {
            setShowForm(false);
            setEditing(null);
            fetchServices();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      </Modal>

      <Card
        title="All services"
        description="Uncheck Active to hide a service from the public site."
        actions={<Badge tone="slate">{items.length} total</Badge>}
      >
        <div className="relative mb-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            id="service-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search services..."
            className="pl-9"
          />
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={EyeOff}
            title={items.length ? "No matching services" : "No services yet"}
            description={
              items.length
                ? "Try a different search term."
                : "Create your first service to get started."
            }
            action={
              items.length ? undefined : (
                <Button icon={Plus} onClick={openCreate}>
                  New service
                </Button>
              )
            }
          />
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {filtered.map((service) => (
                <div
                  key={service._id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-slate-900">{service.title}</p>
                        <Badge tone={service.isActive ? "green" : "slate"}>
                          {service.isActive ? "Active" : "Hidden"}
                        </Badge>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge tone="slate">{service.category || "—"}</Badge>
                    <span className="break-all font-mono text-[11px] text-slate-500">
                      {service.path}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={service.isActive ? EyeOff : Eye}
                      aria-label={service.isActive ? "Hide service" : "Show service"}
                      onClick={() => handleToggleActive(service)}
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Pencil}
                      aria-label={`Edit ${service.title}`}
                      onClick={() => openEdit(service)}
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${service.title}`}
                      onClick={() => handleDelete(service)}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full min-w-[900px] table-fixed text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="w-[30%] px-4 pb-3 font-medium">Service</th>
                  <th className="w-[12%] px-4 pb-3 font-medium">Category</th>
                  <th className="w-[26%] px-4 pb-3 font-medium">Path</th>
                  <th className="w-[14%] px-4 pb-3 font-medium">Status</th>
                  <th className="w-[18%] px-4 pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((service) => (
                  <tr key={service._id} className="hover:bg-slate-50">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                          <ServiceIcon name={service.icon} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900">
                            {service.title}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                      {service.category || "—"}
                    </td>
                    <td
                      className="overflow-hidden truncate whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500"
                      title={service.path}
                    >
                      {service.path}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <Badge tone={service.isActive ? "green" : "slate"}>
                        {service.isActive ? "Active" : "Hidden"}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={service.isActive ? EyeOff : Eye}
                          aria-label={
                            service.isActive ? "Hide service" : "Show service"
                          }
                          onClick={() => handleToggleActive(service)}
                        />
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={Pencil}
                          aria-label={`Edit ${service.title}`}
                          onClick={() => openEdit(service)}
                        />
                        <Button
                          variant="danger"
                          size="sm"
                          icon={Trash2}
                          aria-label={`Delete ${service.title}`}
                          onClick={() => handleDelete(service)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
