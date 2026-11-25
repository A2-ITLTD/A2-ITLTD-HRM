"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  Users,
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
} from "@/components/dashboard/ui";
import ImageUploadFactory from "../components/forms/ImageUploadFactory";

const API = process.env.NEXT_PUBLIC_API_URL;

const emptyForm = {
  name: "",
  title: "",
  image: "",
  publicId: "",
  order: 0,
  isActive: true,
};

export default function TeamPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const fetchLeaders = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/leaders/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to load team");
      const data = await response.json();
      setLeaders(Array.isArray(data.data) ? data.data : []);
    } catch (error) {
      console.error("Error fetching team:", error);
      toast.error("Could not load team members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) fetchLeaders();
  }, [token, isAdmin, isModerator]);

  const openCreate = () => {
    setEditing(null);
    const nextOrder = leaders.reduce(
      (max, member) => Math.max(max, Number(member.order) || 0),
      0,
    );
    setForm({ ...emptyForm, order: nextOrder + 1 });
    setShowForm(true);
  };

  const openEdit = (leader) => {
    setEditing(leader);
    setForm({
      name: leader.name || "",
      title: leader.title || "",
      image: leader.image || "",
      publicId: leader.publicId || "",
      order: leader.order ?? 0,
      isActive: leader.isActive ?? true,
    });
    setShowForm(true);
  };

  const setField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSave = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.title.trim()) {
      toast.error("Name and title are required.");
      return;
    }

    try {
      const response = await fetch(
        editing ? `${API}/api/leaders/${editing._id}` : `${API}/api/leaders`,
        {
          method: editing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: form.name.trim(),
            title: form.title.trim(),
            image: form.image,
            publicId: form.publicId,
            order: Number(form.order) || 0,
            isActive: form.isActive,
          }),
        },
      );
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Could not save team member.");
        return;
      }
      toast.success(editing ? "Team member updated." : "Team member added.");
      setShowForm(false);
      setEditing(null);
      await fetchLeaders();
    } catch (error) {
      console.error("Error saving team member:", error);
      toast.error("Could not save team member.");
    }
  };

  const handleToggleActive = async (leader) => {
    try {
      const response = await fetch(`${API}/api/leaders/${leader._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !leader.isActive }),
      });
      if (!response.ok) throw new Error("Failed to update");
      toast.success(leader.isActive ? "Member hidden." : "Member visible.");
      await fetchLeaders();
    } catch (error) {
      toast.error("Could not update the member.");
    }
  };

  const handleDelete = async (leader) => {
    if (!window.confirm(`Delete ${leader.name}?`)) return;
    try {
      const response = await fetch(`${API}/api/leaders/${leader._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete");
      toast.success("Team member deleted.");
      await fetchLeaders();
    } catch (error) {
      toast.error("Could not delete the member.");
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
        breadcrumb={["Dashboard", "Site", "Team"]}
        title="Team / Leadership"
        description="Manage the people shown in the leadership section of the About page."
        actions={
          <Button icon={Plus} onClick={openCreate}>
            Add member
          </Button>
        }
      />

      <Card
        title="Team members"
        description="First 5 by order show on the About page; visitors can expand to see the rest. Use the eye button to hide a member."
        actions={<Badge tone="slate">{leaders.length} total</Badge>}
      >
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : leaders.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No team members yet"
            description="Add your first member to show them on the About page."
            action={<Button icon={Plus} onClick={openCreate}>Add member</Button>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader) => (
              <div
                key={leader._id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="aspect-square bg-slate-100">
                  {leader.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-slate-900">{leader.name}</p>
                    <Badge tone={leader.isActive ? "green" : "slate"}>
                      {leader.isActive ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500">{leader.title}</p>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={leader.isActive ? EyeOff : Eye}
                      aria-label={leader.isActive ? "Hide member" : "Show member"}
                      onClick={() => handleToggleActive(leader)}
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Pencil}
                      aria-label={`Edit ${leader.name}`}
                      onClick={() => openEdit(leader)}
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${leader.name}`}
                      onClick={() => handleDelete(leader)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editing ? "Edit team member" : "Add team member"}
        description="Photo is uploaded to Cloudinary and stored with the member."
        className="max-w-2xl"
      >
        <form className="space-y-5" onSubmit={handleSave}>
          <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-800">
            Please check the existing member photos first and try to match their
            pose, background colour and framing before choosing an image. Keep
            the photo under 1 MB.
          </div>
          <ImageUploadFactory
            type="leadership"
            label="Member photo"
            maxSizeMB={1}
            currentImage={form.image}
            onUploaded={(data) =>
              setForm((current) => ({
                ...current,
                image: data.url,
                publicId: data.publicId,
              }))
            }
            onImageUploaded={(url) => setField("image", url)}
          />
          <Input
            id="leader-name"
            label="Name"
            value={form.name}
            onChange={(event) => setField("name", event.target.value)}
            required
          />
          <Input
            id="leader-title"
            label="Title / Position"
            value={form.title}
            onChange={(event) => setField("title", event.target.value)}
            placeholder="e.g. CEO"
            required
          />
          <Input
            id="leader-order"
            label="Display order"
            type="number"
            value={form.order}
            onChange={(event) => setField("order", event.target.value)}
          />
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => setField("isActive", event.target.checked)}
              className="h-4 w-4 accent-[#2563eb]"
            />
            Visible on the About page
          </label>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">Save member</Button>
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
