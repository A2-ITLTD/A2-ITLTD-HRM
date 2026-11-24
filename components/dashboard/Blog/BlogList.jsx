"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Pencil, RefreshCw, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api/authFetch";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
} from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function BlogList() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleting, setDeleting] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (searchQuery.trim()) params.set("search", searchQuery.trim());

      const response = await authFetch(`${API}/api/blog/admin/blogs?${params}`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error("Could not load blog posts.");
        return;
      }

      setItems((data.blogs || []).filter((item) => item.status !== "archived"));
      setPages(data.pagination?.pages || 1);
    } catch (error) {
      console.error("Error loading blog posts:", error);
      toast.error("Could not load blog posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [page, searchQuery]);

  const handleDelete = async (post) => {
    if (!window.confirm(`Permanently delete "${post.title}"?`)) return;

    setDeleting(post._id);
    try {
      const response = await authFetch(
        `${API}/api/blog/admin/blogs/${post._id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Could not delete the post.");
        return;
      }

      toast.success("Post deleted.");
      await load();
    } catch (error) {
      console.error("Error deleting blog post:", error);
      toast.error("Could not delete the post.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <Card
      title="Blog posts"
      description="Create and manage the articles shown on the public blog."
      actions={
        <>
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            onClick={load}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            size="sm"
            icon={FileText}
            onClick={() => router.push("/dashboard/blog/new")}
          >
            New post
          </Button>
        </>
      }
    >
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          id="blog-search"
          type="search"
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setPage(1);
          }}
          placeholder="Search posts..."
          className="pl-9"
        />
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
      ) : items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={searchQuery ? "No matching posts" : "No blog posts yet"}
          description={
            searchQuery
              ? "Try a different search term."
              : "Create your first article to start the blog."
          }
          action={
            searchQuery ? undefined : (
              <Button
                icon={FileText}
                onClick={() => router.push("/dashboard/blog/new")}
              >
                New post
              </Button>
            )
          }
        />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="pb-3 font-medium">Title</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Published</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((post) => (
                  <tr key={post._id} className="hover:bg-slate-50">
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-slate-900">{post.title}</p>
                      {post.excerpt ? (
                        <p className="mt-1 max-w-md truncate text-xs text-slate-500">
                          {post.excerpt}
                        </p>
                      ) : null}
                    </td>
                    <td className="py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge
                          tone={post.status === "published" ? "green" : "slate"}
                        >
                          {post.status}
                        </Badge>
                        {post.isFeatured ? (
                          <Badge tone="blue">Featured</Badge>
                        ) : null}
                      </div>
                    </td>
                    <td className="py-3.5 text-slate-600">
                      {post.publishDate
                        ? new Date(post.publishDate).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="py-3.5">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={Pencil}
                          aria-label={`Edit ${post.title}`}
                          onClick={() =>
                            router.push(`/dashboard/blog?post=${post._id}`)
                          }
                        />
                        <Button
                          variant="danger"
                          size="sm"
                          icon={Trash2}
                          aria-label={`Delete ${post.title}`}
                          disabled={deleting === post._id}
                          onClick={() => handleDelete(post)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((value) => value - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-slate-500">
                Page {page} of {pages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= pages}
                onClick={() => setPage((value) => value + 1)}
              >
                Next
              </Button>
            </div>
          ) : null}
        </>
      )}
    </Card>
  );
}
