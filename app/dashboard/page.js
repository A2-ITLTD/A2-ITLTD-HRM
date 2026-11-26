"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  FileText,
  ShoppingCart,
  Image as ImageIcon,
  UserPlus,
} from "lucide-react";
import { Button, Card, EmptyState, PageHeader } from "@/components/dashboard/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_COUNTS = {
  blogs: null,
  services: null,
  portfolio: null,
  packages: null,
  users: null,
};

const display = (value) => (value === null ? "—" : String(value));

export default function Dashboard() {
  const { user, token } = useAuth();
  const [counts, setCounts] = useState(EMPTY_COUNTS);
  const [packageHighlights, setPackageHighlights] = useState([]);

  useEffect(() => {
    let active = true;

    const read = async (path) => {
      const response = await fetch(`${API_BASE}${path}`);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      return response.json();
    };

    Promise.all([
      read("/api/blog"),
      read("/api/services"),
      read("/api/portfolio"),
      read("/api/promotional-packages"),
    ])
      .then(([blogs, services, portfolio, packages]) => {
        if (!active) return;
        setCounts((current) => ({
          ...current,
          blogs: blogs.pagination?.total ?? blogs.blogs?.length ?? 0,
          services: services.count ?? services.services?.length ?? 0,
          portfolio: portfolio.count ?? portfolio.portfolios?.length ?? 0,
          packages: packages.count ?? packages.packages?.length ?? 0,
        }));
        setPackageHighlights((packages.packages || []).slice(0, 3));
      })
      .catch((error) => {
        console.error("Failed to load dashboard counts:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!token || user?.role !== "admin") return;
    let active = true;

    fetch(`${API_BASE}/api/users`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active && data) {
          setCounts((current) => ({
            ...current,
            users: data.count ?? data.users?.length ?? 0,
          }));
        }
      })
      .catch((error) => {
        console.error("Failed to load user count:", error);
      });

    return () => {
      active = false;
    };
  }, [token, user?.role]);

  const stats = [
    {
      label: "Total Blogs",
      value: display(counts.blogs),
      icon: FileText,
      href: "/dashboard/blog",
    },
    {
      label: "Total Services",
      value: display(counts.services),
      icon: ShoppingCart,
      href: "/dashboard/services",
    },
    {
      label: "Portfolio Items",
      value: display(counts.portfolio),
      icon: ImageIcon,
      href: "/dashboard/portfolio",
    },
    {
      label: "Promotional Packages",
      value: display(counts.packages),
      icon: ShoppingCart,
      href: "/dashboard/packages",
    },
    ...(user?.role === "admin"
      ? [
          {
            label: "Total Users",
            value: display(counts.users),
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
            href="/dashboard/blog?action=create"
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
          <Button href="/dashboard/team" variant="secondary" icon={Users}>
            Manage team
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
  );
}
