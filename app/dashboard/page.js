"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  FileText,
  ShoppingCart,
  Image as ImageIcon,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { Button, Card, EmptyState, PageHeader } from "@/components/dashboard/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export default function Dashboard() {
  const { user, token } = useAuth();
  const [projectHighlights, setProjectHighlights] = useState([]);
  const [packageHighlights, setPackageHighlights] = useState([]);

  useEffect(() => {
    const loadDashboardPromotions = async () => {
      try {
        const [projectsResponse, packagesResponse] = await Promise.all([
          fetch(`${API_BASE}/api/promotional-projects/admin/all`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/api/promotional-packages/admin/all`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const projectsData = await projectsResponse.json();
        const packagesData = await packagesResponse.json();

        setProjectHighlights((projectsData.projects || []).slice(0, 3));
        setPackageHighlights((packagesData.packages || []).slice(0, 3));
      } catch (error) {
        console.error("Failed to load dashboard promotions:", error);
      }
    };

    if (token) loadDashboardPromotions();
  }, [token]);

  const stats = [
    {
      label: "Total Blogs",
      value: "0",
      icon: FileText,
      href: "/dashboard/blogs",
    },
    {
      label: "Total Services",
      value: "11",
      icon: ShoppingCart,
      href: "/dashboard/services",
    },
    {
      label: "Portfolio Items",
      value: "0",
      icon: ImageIcon,
      href: "/dashboard/portfolio",
    },
    {
      label: "Promotional Projects",
      value: String(projectHighlights.length),
      icon: TrendingUp,
      href: "/dashboard/projects",
    },
    {
      label: "Promotional Packages",
      value: String(packageHighlights.length),
      icon: ShoppingCart,
      href: "/dashboard/solutions",
    },
    ...(user?.role === "admin"
      ? [
          {
            label: "Total Users",
            value: "0",
            icon: Users,
            href: "/dashboard/users",
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Overview"]}
        title={
          <>
            Welcome back,{" "}
            <span className="text-[#2563eb]">{user?.name}</span>
          </>
        }
        description="Manage your A2IT content and team from here"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="transition hover:border-blue-200 hover:shadow-md"
            >
              <Link href={stat.href} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">
                    {stat.label}
                  </span>
                  <span className="block text-2xl font-semibold text-slate-900">
                    {stat.value}
                  </span>
                </span>
              </Link>
            </Card>
          );
        })}
      </div>

      <Card
        title="Quick actions"
        description="Jump straight into the most common tasks."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Button
            href="/dashboard/blogs?action=create"
            variant="secondary"
            icon={FileText}
          >
            Create blog
          </Button>
          <Button
            href="/dashboard/services?action=create"
            variant="secondary"
            icon={ShoppingCart}
          >
            Add service
          </Button>
          <Button
            href="/dashboard/portfolio?action=create"
            variant="secondary"
            icon={ImageIcon}
          >
            Add project
          </Button>
          <Button href="/dashboard/employees" variant="secondary" icon={Users}>
            Manage employees
          </Button>
          {user?.role === "admin" ? (
            <Button
              href="/dashboard/users?action=create"
              variant="secondary"
              icon={UserPlus}
            >
              Add user
            </Button>
          ) : null}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          title="Recent projects"
          description="Latest promotional projects on the site."
        >
          {projectHighlights.length ? (
            <ul className="divide-y divide-slate-100">
              {projectHighlights.map((project, index) => (
                <li
                  key={project._id || project.id || index}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="truncate text-sm font-medium text-slate-800">
                    {project.title || project.name}
                  </span>
                  {project.client ? (
                    <span className="shrink-0 text-xs text-slate-400">
                      {project.client}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={TrendingUp}
              title="No projects yet"
              description="Projects you add will show up here."
            />
          )}
        </Card>

        <Card
          title="Packages"
          description="Your current promotional packages."
        >
          {packageHighlights.length ? (
            <ul className="divide-y divide-slate-100">
              {packageHighlights.map((item, index) => (
                <li
                  key={item._id || item.id || index}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="truncate text-sm font-medium text-slate-800">
                    {item.name || item.title}
                  </span>
                  {item.newPrice ? (
                    <span className="shrink-0 text-xs text-slate-400">
                      {item.newPrice}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={ShoppingCart}
              title="No packages yet"
              description="Packages you add will show up here."
            />
          )}
        </Card>
      </div>
    </div>
  );
}
