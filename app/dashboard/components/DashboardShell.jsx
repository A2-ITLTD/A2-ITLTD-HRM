"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { Toaster } from "react-hot-toast";
import {
  LogOut,
  Menu,
  X,
  FileText,
  Settings,
  Users,
  ShoppingCart,
  Image as ImageIcon,
  Lightbulb,
  TrendingUp,
  Globe,
  LayoutDashboard,
  Award,
  BriefcaseBusiness,
  Bot,
} from "lucide-react";
import Link from "next/link";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const DashboardNavLink = ({ item, pathname, onClick }) => {
  const Icon = item.icon;
  const isActive =
    pathname === item.href ||
    (item.href !== "/dashboard" && pathname?.startsWith(`${item.href}/`));

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cx(
        "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
        isActive
          ? "bg-blue-50 font-semibold text-[#2563eb]"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
      )}
    >
      {isActive ? (
        <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#2563eb]" />
      ) : null}
      <Icon className="h-[18px] w-[18px] shrink-0" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
};

const DashboardNav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();
  const { logo, siteName } = useSiteSettings();

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock background scroll while the mobile drawer is open.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navGroups = [
    {
      label: "Overview",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
          href: "/dashboard",
        },
      ],
    },
    {
      label: "Content",
      items: [
        { id: "blog", label: "Blog", icon: FileText, href: "/dashboard/blog" },
        {
          id: "services",
          label: "Services",
          icon: ShoppingCart,
          href: "/dashboard/services",
        },
        {
          id: "solutions",
          label: "Solutions",
          icon: Lightbulb,
          href: "/dashboard/solutions",
        },
        {
          id: "portfolio",
          label: "Portfolio",
          icon: BriefcaseBusiness,
          href: "/dashboard/portfolio",
        },
        {
          id: "team",
          label: "Team / Leadership",
          icon: Users,
          href: "/dashboard/team",
        },
      ],
    },
    {
      label: "Career",
      items: [
        {
          id: "career-jobs",
          label: "Jobs",
          icon: BriefcaseBusiness,
          href: "/dashboard/career",
        },
        {
          id: "career-applications",
          label: "Applications",
          icon: FileText,
          href: "/dashboard/career/applications",
        },
      ],
    },
    {
      label: "Commerce",
      items: [
        {
          id: "packages",
          label: "Packages",
          icon: TrendingUp,
          href: "/dashboard/packages",
        },
      ],
    },
    {
      label: "Site",
      items: [
        {
          id: "client-showcase",
          label: "Clients Logo",
          icon: ImageIcon,
          href: "/dashboard/client-showcase",
        },
        {
          id: "company-gallery",
          label: "Company Gallery",
          icon: ImageIcon,
          href: "/dashboard/company-gallery",
        },
        {
          id: "website-info",
          label: "Website Info",
          icon: Globe,
          href: "/dashboard/website-info",
        },
        {
          id: "chatbot",
          label: "Chatbot",
          icon: Bot,
          href: "/dashboard/chatbot",
        },
        {
          id: "page-images",
          label: "Page Images",
          icon: ImageIcon,
          href: "/dashboard/page-images",
        },

        {
          id: "track-records",
          label: "Track Records",
          icon: Award,
          href: "/dashboard/track-records",
        },
      ],
    },
    {
      label: "System",
      items: [
        ...(user?.role === "admin"
          ? [{ id: "users", label: "Users", icon: Users, href: "/dashboard/users" }]
          : []),
        {
          id: "media",
          label: "Media Config",
          icon: ImageIcon,
          href: "/dashboard/media",
        },
        {
          id: "settings",
          label: "Settings",
          icon: Settings,
          href: "/dashboard/settings",
        },
      ],
    },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <>
      <header className="lg:hidden fixed top-0 left-0 right-0 z-20 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
          className="-ml-2 rounded-lg p-2 text-slate-700 transition hover:bg-slate-100"
        >
          <Menu className="h-6 w-6" />
        </button>
        <Link href="/dashboard" aria-label="A2IT Dashboard home">
          <Image
            src={logo || "/logo/A2ITLogo.png"}
            alt={siteName ? `${siteName} logo` : "A2IT Ltd logo"}
            width={120}
            height={40}
            unoptimized
            className="h-8 w-auto"
          />
        </Link>
      </header>

      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:w-64 lg:translate-x-0 lg:shadow-none ${
          mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <Link href="/dashboard" aria-label="A2IT Dashboard home">
            <Image
              src={logo || "/logo/A2ITLogo.png"}
              alt={siteName ? `${siteName} logo` : "A2IT Ltd logo"}
              width={120}
              height={40}
              unoptimized
              className="h-9 w-auto"
            />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 lg:hidden"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <DashboardNavLink
                    key={item.id}
                    item={item}
                    pathname={pathname}
                    onClick={() => setMobileMenuOpen(false)}
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="mt-2 border-t border-slate-100 px-2 pt-4">
            <div className="mb-3">
              <p className="text-xs text-slate-400">Logged in as</p>
              <p className="truncate text-sm font-semibold text-slate-900">
                {user?.name}
              </p>
              <p className="text-xs capitalize text-[#2563eb]">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default function DashboardShell({ children }) {
  return (
    <div className="flex h-screen bg-[#f8fafc]">
      <DashboardNav />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: "10px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 12px 32px -12px rgba(15,23,42,0.25)",
            fontSize: "14px",
          },
        }}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pt-14 lg:ml-64 lg:pt-0">
        <div className="mx-auto w-full max-w-7xl p-4 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
