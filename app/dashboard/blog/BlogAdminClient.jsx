"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button, PageHeader } from "@/components/dashboard/ui";
import BlogList from "@/components/dashboard/Blog/BlogList";
import BlogCreate from "@/components/dashboard/Blog/BlogCreate";
import BlogEdit from "@/components/dashboard/Blog/BlogEdit";

export default function BlogAdminClient() {
  const searchParams = useSearchParams();
  const postId = searchParams.get("post");
  const isCreateMode =
    searchParams.get("new") === "1" || searchParams.get("action") === "create";

  if (postId) {
    return (
      <div className="space-y-6">
        <PageHeader
          breadcrumb={["Dashboard", "Content", "Blog"]}
          title="Edit post"
          description="Update the article and its publish state."
          actions={
            <Button href="/dashboard/blog" variant="secondary" icon={ArrowLeft}>
              All posts
            </Button>
          }
        />
        <BlogEdit postId={postId} />
      </div>
    );
  }

  if (isCreateMode) {
    return (
      <div className="space-y-6">
        <PageHeader
          breadcrumb={["Dashboard", "Content", "Blog"]}
          title="New post"
          description="Write a new article for the public blog."
          actions={
            <Button href="/dashboard/blog" variant="secondary" icon={ArrowLeft}>
              All posts
            </Button>
          }
        />
        <BlogCreate />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Content", "Blog"]}
        title="Blog"
        description="Write and publish articles for the public blog."
      />
      <BlogList />
    </div>
  );
}
