"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button, PageHeader } from "@/components/dashboard/ui";
import BlogCreate from "@/components/dashboard/Blog/BlogCreate";

export default function NewBlogPage() {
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
