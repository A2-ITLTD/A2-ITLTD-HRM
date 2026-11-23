"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Plus, Power, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
} from "@/components/dashboard/ui";
import ImageUploadFactory from "../components/forms/ImageUploadFactory";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ClientShowcasePage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pendingImageUrl, setPendingImageUrl] = useState(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchLogos = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/client-logos/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setLogos(data.logos || []);
      } else {
        toast.error("Could not load client logos.");
      }
    } catch (err) {
      console.error("Error fetching client logos:", err);
      toast.error("Could not load client logos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) fetchLogos();
  }, [token, isAdmin, isModerator]);

  const handleAddLogo = async () => {
    if (!pendingImageUrl) {
      toast.error("Please upload a logo image first");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API}/api/client-logos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          image: pendingImageUrl,
          name,
          order: logos.length,
        }),
      });

      if (response.ok) {
        setPendingImageUrl(null);
        setName("");
        toast.success("Client logo added.");
        await fetchLogos();
      } else {
        const data = await response.json();
        toast.error(data.message || "Failed to save logo");
      }
    } catch (err) {
      console.error("Error saving client logo:", err);
      toast.error("Failed to save logo");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (logo) => {
    try {
      const response = await fetch(`${API}/api/client-logos/${logo._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !logo.isActive }),
      });

      if (response.ok) {
        toast.success(logo.isActive ? "Logo hidden." : "Logo visible.");
        await fetchLogos();
      } else {
        toast.error("Could not update the logo.");
      }
    } catch (err) {
      console.error("Error updating client logo:", err);
      toast.error("Could not update the logo.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this client logo?")) return;

    try {
      const response = await fetch(`${API}/api/client-logos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        toast.success("Client logo deleted.");
        await fetchLogos();
      } else {
        toast.error("Could not delete the logo.");
      }
    } catch (err) {
      console.error("Error deleting client logo:", err);
      toast.error("Could not delete the logo.");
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
        breadcrumb={["Dashboard", "Site", "Clients Logo"]}
        title="Clients Logo"
        description="Upload and manage the client logos shown on the homepage."
      />

      <Card title="Add new logo" description="Logos appear in the homepage showcase.">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <ImageUploadFactory
            type="clients"
            label="Logo image"
            onImageUploaded={(url) => setPendingImageUrl(url)}
            currentImage={pendingImageUrl}
          />
          <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-end md:flex-1">
            <div className="w-full sm:flex-1">
              <Input
                id="client-name"
                label="Client name (optional)"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Acme Corp"
              />
            </div>
            <Button
              icon={Plus}
              onClick={handleAddLogo}
              disabled={saving || !pendingImageUrl}
            >
              {saving ? "Saving..." : "Add logo"}
            </Button>
          </div>
        </div>
      </Card>

      <Card
        title="Current logos"
        description="Toggle visibility or remove a logo from the showcase."
        actions={<Badge tone="slate">{logos.length} total</Badge>}
      >
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : logos.length === 0 ? (
          <EmptyState
            title="No client logos yet"
            description="Upload a logo above to start the homepage showcase."
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {logos.map((logo) => (
              <div
                key={logo._id}
                className={`flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-sm ${
                  logo.isActive ? "bg-white" : "bg-slate-50 opacity-60"
                }`}
              >
                <div className="flex h-20 w-full items-center justify-center">
                  <img
                    src={logo.image}
                    alt={logo.name || "Client logo"}
                    className="max-h-16 max-w-full object-contain"
                  />
                </div>
                <p className="w-full truncate text-center text-xs text-slate-600">
                  {logo.name || "—"}
                </p>
                <Badge tone={logo.isActive ? "green" : "slate"}>
                  {logo.isActive ? "Visible" : "Hidden"}
                </Badge>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Power}
                    aria-label={
                      logo.isActive ? "Hide from site" : "Show on site"
                    }
                    onClick={() => handleToggleActive(logo)}
                  />
                  {isAdmin ? (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${logo.name || "logo"}`}
                      onClick={() => handleDelete(logo._id)}
                    />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
