"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Copy,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  RefreshCw,
  Search,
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
  PageHeader,
} from "@/components/dashboard/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const FOLDERS = [
  "portfolio",
  "employees",
  "services",
  "blogs",
  "users",
  "settings",
  "general",
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15";

function MediaCard({ resource, onCopy, onDelete, isDocument = false }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md">
      <div className="flex aspect-[16/10] items-center justify-center bg-slate-100">
        {isDocument ? (
          <div className="flex flex-col items-center gap-2 text-slate-500">
            <FileText aria-hidden="true" className="h-12 w-12 text-blue-600" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              {resource.format || "file"}
            </span>
          </div>
        ) : (
          <img
            src={resource.secure_url}
            alt={resource.public_id}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <Badge tone="blue">{folderOf(resource)}</Badge>
          <p className="mt-2 break-all font-mono text-xs text-slate-500">
            {resource.public_id}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={Copy}
            onClick={() => onCopy(resource.secure_url)}
          >
            Copy URL
          </Button>
          <Button
            size="sm"
            icon={ExternalLink}
            href={resource.secure_url}
            target="_blank"
            rel="noreferrer"
          >
            Open
          </Button>
          {!isDocument ? (
            <Button
              variant="danger"
              size="sm"
              icon={Trash2}
              aria-label={`Delete ${resource.public_id}`}
              onClick={() => onDelete(resource.public_id)}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

const folderOf = (resource) => {
  const parts = String(resource.public_id || "").split("/");
  return parts.length >= 2 ? parts[1] : "general";
};

export default function MediaPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [mediaTab, setMediaTab] = useState("images");

  const canAccess = isAdmin || isModerator;

  const filteredResources = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return resources
      .filter((resource) => {
        const publicId = String(resource.public_id || "").toLowerCase();
        const secureUrl = String(resource.secure_url || "").toLowerCase();
        const matchesSearch =
          publicId.includes(query) || secureUrl.includes(query);
        const matchesFolder =
          selectedFolder === "all" || folderOf(resource) === selectedFolder;
        return matchesSearch && matchesFolder;
      })
      .sort((a, b) =>
        String(b.created_at || "").localeCompare(String(a.created_at || "")),
      );
  }, [resources, searchQuery, selectedFolder]);

  const groupedResources = useMemo(
    () =>
      filteredResources.reduce((grouped, resource) => {
        const folder = folderOf(resource);
        if (!grouped[folder]) grouped[folder] = [];
        grouped[folder].push(resource);
        return grouped;
      }, {}),
    [filteredResources],
  );

  const fetchResources = async () => {
    try {
      setLoading(true);
      const endpoint =
        mediaTab === "documents"
          ? "/api/upload/documents/list"
          : "/api/upload/media/list";
      const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setResources(data.resources || []);
      }
    } catch (error) {
      console.error("Error fetching media resources:", error);
      toast.error("Could not load media.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchResources();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, mediaTab]);

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("image", selectedFile);
      const uploadTargetFolder =
        selectedFolder === "all" ? "portfolio" : selectedFolder;

      const response = await fetch(
        `${API_BASE}/api/upload/image/${uploadTargetFolder}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      const data = await response.json();
      if (response.ok && data?.success) {
        setSelectedFile(null);
        setPreviewUrl("");
        toast.success("Image uploaded.");
        await fetchResources();
      } else {
        toast.error(data?.error || "Upload failed");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (publicId) => {
    if (!window.confirm("Delete this image from Cloudinary?")) return;

    try {
      const response = await fetch(
        `${API_BASE}/api/upload/portfolio?publicId=${encodeURIComponent(publicId)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.ok) {
        setResources((prev) =>
          prev.filter((resource) => resource.public_id !== publicId),
        );
        toast.success("Image deleted.");
      } else {
        toast.error("Could not delete the image.");
      }
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Delete failed");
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
        <p className="py-10 text-center text-sm text-slate-600">
          Access denied. Admin or moderator only.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "System", "Media Config"]}
        title="Media Config"
        description="Browse Cloudinary images and documents stored under a2it/."
        actions={
          <>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search public ID or URL..."
                className={`${inputClass} w-full pl-9 sm:w-72`}
              />
            </div>
            <Button
              variant="secondary"
              icon={RefreshCw}
              onClick={fetchResources}
            >
              Refresh
            </Button>
          </>
        }
      />

      <div className="flex gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "images", label: "Images" },
          { id: "documents", label: "Documents" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMediaTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mediaTab === tab.id
                ? "bg-[#0066ff] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mediaTab === "images" ? (
      <Card
        title="Upload image"
        description="Choose a folder to keep assets organized."
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="w-full lg:w-56">
            <label
              htmlFor="media-folder"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Folder
            </label>
            <select
              id="media-folder"
              value={selectedFolder}
              onChange={(event) => setSelectedFolder(event.target.value)}
              className={inputClass}
            >
              <option value="all">All Folders</option>
              {FOLDERS.map((folder) => (
                <option key={folder} value={folder}>
                  {folder.charAt(0).toUpperCase() + folder.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            Choose image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0] || null;
                setSelectedFile(file);
                setPreviewUrl(file ? URL.createObjectURL(file) : "");
              }}
            />
          </label>

          {selectedFile ? (
            <Button
              variant="ghost"
              icon={X}
              onClick={() => {
                setSelectedFile(null);
                setPreviewUrl("");
              }}
            >
              Clear
            </Button>
          ) : null}

          <Button
            icon={Upload}
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </div>

        {previewUrl ? (
          <div className="mt-5 flex items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <img
              src={previewUrl}
              alt="Preview"
              className="h-24 w-36 rounded-lg border border-slate-200 object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {selectedFile?.name}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Ready to upload
                {selectedFolder === "all" ? " to portfolio" : ""}.
              </p>
            </div>
          </div>
        ) : null}
      </Card>
      ) : null}

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">
            Loading {mediaTab === "documents" ? "documents" : "images"}...
          </p>
        </Card>
      ) : filteredResources.length === 0 ? (
        <Card>
          <EmptyState
            icon={ImageIcon}
            title={mediaTab === "documents" ? "No documents found" : "No media found"}
            description={
              mediaTab === "documents"
                ? "PDFs and other raw files stored in Cloudinary will appear here."
                : "Upload an image above or try a different search or folder."
            }
          />
        </Card>
      ) : searchQuery.trim() ? (
        <Card
          title="Search results"
          description={`${filteredResources.length} matching image(s)`}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredResources.map((resource) => (
              <MediaCard
                key={resource.public_id}
                resource={resource}
                onCopy={handleCopy}
                onDelete={handleDelete}
                isDocument={mediaTab === "documents"}
              />
            ))}
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedResources)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([folder, folderResources]) => (
              <Card
                key={folder}
                title={
                  <span className="capitalize">{folder}</span>
                }
                description={`${folderResources.length} ${mediaTab === "documents" ? "file(s)" : "image(s)"}`}
                actions={<Badge tone="slate">a2it/{folder}</Badge>}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {folderResources.map((resource) => (
                    <MediaCard
                      key={resource.public_id}
                      resource={resource}
                      onCopy={handleCopy}
                      onDelete={handleDelete}
                      isDocument={mediaTab === "documents"}
                    />
                  ))}
                </div>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
}
