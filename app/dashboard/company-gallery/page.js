"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Pin,
  PinOff,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
} from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL;
const GALLERY_FOLDERS = ["a2it/gallery", "a2it/general"];

export default function CompanyGalleryPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const fileInputRef = useRef(null);
  const urlsRef = useRef(new Set());
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedOrder, setPinnedOrder] = useState([]);
  const [savingOrder, setSavingOrder] = useState(false);

  const canAccess = isAdmin || isModerator;

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  const fetchResources = async () => {
    try {
      setLoading(true);

      const lists = await Promise.all(
        GALLERY_FOLDERS.map(async (folder) => {
          const response = await fetch(
            `${API}/api/upload/media/list?folder=${encodeURIComponent(folder)}`,
            { headers: { Authorization: `Bearer ${token}` } },
          );
          if (!response.ok) return [];
          const data = await response.json().catch(() => ({}));
          return data.resources || [];
        }),
      );

      const byId = new Map();
      lists.flat().forEach((resource) => {
        if (resource?.public_id) byId.set(resource.public_id, resource);
      });

      setResources(
        Array.from(byId.values()).sort((a, b) => {
          const aTime = new Date(a.created_at || 0).getTime();
          const bTime = new Date(b.created_at || 0).getTime();
          return bTime - aTime;
        }),
      );
    } catch (error) {
      console.error("Error fetching gallery images:", error);
      toast.error("Could not load gallery images.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && canAccess) fetchResources();
  }, [token, canAccess]);

  const fetchOrder = async () => {
    try {
      const response = await fetch(`${API}/api/gallery/order`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) return;
      const data = await response.json();
      setPinnedOrder((data.items || []).map((item) => item.publicId));
    } catch (error) {
      console.error("Error fetching gallery order:", error);
    }
  };

  useEffect(() => {
    if (token && canAccess) fetchOrder();
  }, [token, canAccess]);

  const persistOrder = async (nextOrder) => {
    setSavingOrder(true);
    try {
      const response = await fetch(`${API}/api/gallery/order`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ publicIds: nextOrder }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not save the gallery order.");
        return;
      }

      setPinnedOrder(nextOrder);
      toast.success("Gallery order saved.");
    } catch (error) {
      console.error("Error saving gallery order:", error);
      toast.error("Could not save the gallery order.");
    } finally {
      setSavingOrder(false);
    }
  };

  const togglePin = (publicId) => {
    if (savingOrder) return;
    const nextOrder = pinnedOrder.includes(publicId)
      ? pinnedOrder.filter((id) => id !== publicId)
      : [...pinnedOrder, publicId];
    persistOrder(nextOrder);
  };

  const movePinned = (publicId, direction) => {
    if (savingOrder) return;
    const index = pinnedOrder.indexOf(publicId);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= pinnedOrder.length) return;

    const nextOrder = [...pinnedOrder];
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    persistOrder(nextOrder);
  };

  const handleFilesSelected = (event) => {
    const items = Array.from(event.target.files || []).map((file) => {
      const url = URL.createObjectURL(file);
      urlsRef.current.add(url);
      return { file, url };
    });
    if (items.length) setSelectedFiles((current) => [...current, ...items]);
    event.target.value = "";
  };

  const releaseFile = (item) => {
    URL.revokeObjectURL(item.url);
    urlsRef.current.delete(item.url);
  };

  const removeSelected = (item) => {
    setSelectedFiles((current) => current.filter((entry) => entry.url !== item.url));
    releaseFile(item);
  };

  const clearSelected = () => {
    selectedFiles.forEach(releaseFile);
    setSelectedFiles([]);
  };

  const uploadOne = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${API}/api/upload/gallery/media`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.success) {
      throw new Error(data?.error || `Upload failed for ${file.name}`);
    }
    return data;
  };

  const handleUpload = async () => {
    if (!selectedFiles.length || uploading) return;

    setUploading(true);
    let succeeded = 0;
    const failed = [];

    try {
      for (let i = 0; i < selectedFiles.length; i += 1) {
        const item = selectedFiles[i];
        setUploadProgress(`Uploading ${i + 1} of ${selectedFiles.length}…`);
        try {
          await uploadOne(item.file);
          succeeded += 1;
        } catch (error) {
          console.error(error);
          failed.push(item.file.name);
        }
      }

      clearSelected();
      await fetchResources();

      if (succeeded) toast.success(`${succeeded} file(s) uploaded.`);
      if (failed.length) {
        toast.error(`Failed to upload: ${failed.join(", ")}`);
      }
    } finally {
      setUploading(false);
      setUploadProgress("");
    }
  };

  const handleDelete = async (resource) => {
    if (!window.confirm("Delete this file from the company gallery?")) return;

    try {
      const resourceType = resource.resource_type === "video" ? "video" : "image";
      const response = await fetch(
        `${API}/api/upload/portfolio?publicId=${encodeURIComponent(resource.public_id)}&type=${resourceType}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!response.ok) {
        toast.error("Could not delete the file.");
        return;
      }

      setResources((current) =>
        current.filter((item) => item.public_id !== resource.public_id),
      );
      if (pinnedOrder.includes(resource.public_id)) {
        await persistOrder(
          pinnedOrder.filter((id) => id !== resource.public_id),
        );
      }
      toast.success("File deleted.");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Could not delete the file.");
    }
  };

  const handleCopy = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("URL copied.");
    } catch {
      window.prompt("Copy this URL", url);
    }
  };

  if (!canAccess) {
    return (
      <Card>
        <EmptyState
          icon={ShieldCheck}
          title="Access denied"
          description="Admin or moderator only."
        />
      </Card>
    );
  }

  const orderedResources = [...resources].sort((a, b) => {
    const aIndex = pinnedOrder.indexOf(a.public_id);
    const bIndex = pinnedOrder.indexOf(b.public_id);
    const aRank = aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex;
    const bRank = bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex;
    return aRank - bRank;
  });

  const filteredResources = orderedResources.filter((resource) =>
    resource.public_id
      ?.toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Site", "Company Gallery"]}
        title="Company Gallery"
        description="Upload and manage the images shown in the site gallery."
        actions={
          <Button
            variant="secondary"
            icon={RefreshCw}
            onClick={fetchResources}
            disabled={loading}
          >
            Refresh
          </Button>
        }
      />

      <Card
        title="Upload images & videos"
        description="Files are stored in the a2it/gallery folder. You can select multiple images or videos."
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={handleFilesSelected}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            icon={Plus}
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            Choose files
          </Button>
          {selectedFiles.length ? (
            <Button
              variant="ghost"
              icon={X}
              onClick={clearSelected}
              disabled={uploading}
            >
              Clear
            </Button>
          ) : null}
          <Button
            icon={Upload}
            onClick={handleUpload}
            disabled={!selectedFiles.length || uploading}
          >
            {uploading
              ? uploadProgress || "Uploading…"
              : `Upload${selectedFiles.length ? ` (${selectedFiles.length})` : ""}`}
          </Button>
        </div>

        {selectedFiles.length ? (
          <div className="mt-5">
            <p className="mb-3 text-sm font-medium text-slate-700">
              {selectedFiles.length} file(s) ready to upload
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-6">
              {selectedFiles.map((item) => (
                <div
                  key={item.url}
                  className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
                >
                  {item.file.type.startsWith("video/") ? (
                    <video
                      src={item.url}
                      muted
                      preload="metadata"
                      className="h-24 w-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.url}
                      alt={item.file.name}
                      className="h-24 w-full object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => removeSelected(item)}
                    disabled={uploading}
                    aria-label={`Remove ${item.file.name}`}
                    title="Remove"
                    className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow transition hover:text-red-600 disabled:opacity-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <p className="truncate px-2 py-1.5 text-xs text-slate-500">
                    {item.file.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Card>

      <Card
        title="Gallery media"
        description="Pin images or videos to show them first on the site, then use the arrows to set their order."
        actions={
          <>
            <Badge tone="blue">{pinnedOrder.length} pinned</Badge>
            <Badge tone="slate">{resources.length} total</Badge>
          </>
        }
      >
        <div className="relative mb-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            id="gallery-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search media..."
            className="pl-9"
          />
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : filteredResources.length === 0 ? (
          <EmptyState
            icon={Upload}
            title={resources.length ? "No matching media" : "No gallery media yet"}
            description={
              resources.length
                ? "Try a different search term."
                : "Upload your first image or video above to start the gallery."
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
            {filteredResources.map((resource) => {
              const rank = pinnedOrder.indexOf(resource.public_id);
              const isPinned = rank !== -1;

              return (
                <div
                  key={resource.public_id}
                  className={`overflow-hidden rounded-xl border bg-white transition hover:shadow-sm ${
                    isPinned
                      ? "border-blue-200"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="relative aspect-[16/10] bg-slate-100">
                    {resource.resource_type === "video" ? (
                      <>
                        <video
                          src={resource.secure_url}
                          muted
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          Video
                        </span>
                      </>
                    ) : (
                      <img
                        src={resource.secure_url}
                        alt={resource.public_id}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="space-y-2 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className="truncate text-xs text-slate-500"
                        title={resource.public_id}
                      >
                        {resource.public_id}
                      </p>
                      {isPinned ? (
                        <Badge tone="blue">#{rank + 1}</Badge>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant={isPinned ? "primary" : "secondary"}
                        size="sm"
                        icon={isPinned ? PinOff : Pin}
                        aria-label={isPinned ? "Unpin image" : "Pin image first"}
                        title={isPinned ? "Unpin" : "Pin to top"}
                        disabled={savingOrder}
                        onClick={() => togglePin(resource.public_id)}
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={ChevronUp}
                        aria-label="Move image up"
                        title="Move up"
                        disabled={!isPinned || rank === 0 || savingOrder}
                        onClick={() => movePinned(resource.public_id, -1)}
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={ChevronDown}
                        aria-label="Move image down"
                        title="Move down"
                        disabled={
                          !isPinned ||
                          rank === pinnedOrder.length - 1 ||
                          savingOrder
                        }
                        onClick={() => movePinned(resource.public_id, 1)}
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Copy}
                        aria-label="Copy image URL"
                        onClick={() => handleCopy(resource.secure_url)}
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={ExternalLink}
                        aria-label="Open image"
                        onClick={() =>
                          window.open(
                            resource.secure_url,
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                      />
                      <Button
                        variant="danger"
                        size="sm"
                        icon={Trash2}
                        aria-label="Delete image"
                        onClick={() => handleDelete(resource)}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
