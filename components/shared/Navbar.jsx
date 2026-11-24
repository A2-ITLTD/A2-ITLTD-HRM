"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { FiArrowRight } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";
import { ServiceIcon } from "@/lib/serviceIcons";
import { fetchPublicServices } from "@/lib/api/services";
import { cleanDescription } from "@/lib/servicesFallback";
import { SOLUTION_COLUMNS, buildSolutionGroups } from "@/lib/solutions";
import { fetchSolutions } from "@/lib/api/solutions";

const FALLBACK_SERVICES = [
  { title: "Design & Development", path: "/services/design-development", icon: "FaLaptopCode" },
  { title: "E-Commerce", path: "/services/e-commerce", icon: "FaCartShopping" },
  { title: "Amazon", path: "/services/amazon", icon: "FaAmazon" },
  { title: "Shopify", path: "/services/shopify", icon: "FaShopify" },
  { title: "ERP System Development", path: "/services/erp", icon: "FaVectorSquare" },
  { title: "SEO / SEM / PPC", path: "/services/seo", icon: "FaSearch" },
  { title: "Server and Hosting Services", path: "/services/server-hosting", icon: "FaUsers" },
  { title: "E-bay", path: "/services/e-bay", icon: "FaEbay" },
  { title: "Mobile App Development", path: "/services/mobile-app", icon: "FaMobileAlt" },
  { title: "Social Media", path: "/services/social-media", icon: "FaBullhorn" },
];

const EXTRA_MENU_SERVICES = [
  {
    menuKey: "custom-web-development",
    menuGroup: "development",
    menuOrder: 0,
    title: "Custom Web Development",
    path: "/services/design-development",
    icon: "FaLaptopCode",
    description: "Custom websites and web applications built around your business needs.",
  },
  {
    menuKey: "software-development",
    menuGroup: "development",
    menuOrder: 1,
    title: "Software Development",
    path: "/services/design-development",
    icon: "FaLaptopCode",
    description: "Purpose-built software designed to support your workflows and growth.",
  },
  {
    menuKey: "edtech-platforms",
    menuGroup: "development",
    menuOrder: 2,
    title: "EdTech Platforms",
    path: "/contact?service=edtech-platforms",
    icon: "FaLaptopCode",
    description: "Digital learning platforms for education providers and growing teams.",
  },
  {
    menuKey: "wordpress-development",
    menuGroup: "development",
    title: "WordPress Development",
    path: "/services/design-development",
    icon: "FaLaptopCode",
    description: "Custom WordPress websites, themes, and connected digital experiences.",
  },
  {
    menuKey: "webflow-development",
    menuGroup: "development",
    title: "Webflow Development",
    path: "/services/design-development",
    icon: "FaLaptopCode",
    description: "Responsive Webflow websites designed for flexibility and easy publishing.",
  },
  {
    menuKey: "ai-integration",
    menuGroup: "ai",
    title: "AI Integration",
    path: "/contact?service=ai-integration",
    icon: "FaBrain",
    description: "Connect AI capabilities with your products, tools, and business workflows.",
  },
  {
    menuKey: "ai-automation",
    menuGroup: "ai",
    title: "AI Automation",
    path: "/contact?service=ai-automation",
    icon: "FaCog",
    description: "Use AI to streamline repetitive tasks and make everyday processes more efficient.",
  },
  {
    menuKey: "digital-marketing",
    menuGroup: "growth",
    title: "Digital Marketing",
    path: "/services/seo",
    icon: "FaChartLine",
    description: "Grow your reach through search, campaigns, and connected digital channels.",
  },
  {
    menuKey: "consultation",
    menuGroup: "growth",
    title: "Consultation",
    path: "/contact?service=consultation",
    icon: "FaHeadset",
    description: "Discuss your goals and get guidance on the right digital approach.",
  },
  {
    menuKey: "graphic-design",
    menuGroup: "growth",
    title: "Graphic Design",
    path: "/services/design-development",
    icon: "FaPalette",
    description: "Create clear, consistent visuals for your brand and digital products.",
  },
];

const SERVICE_GROUPS = [
  {
    id: "development",
    title: "Web & App Development",
    icon: "FaLaptopCode",
    matches: ["design-development", "mobile-app", "wordpress", "webflow"],
    featuredTitle: "Build digital experiences made for growth.",
    featuredDescription: "From websites to mobile apps, create useful digital products tailored to your business.",
    featuredPath: "/services/design-development",
    featuredLink: "Explore development",
  },
  {
    id: "ai",
    title: "AI & Automation",
    icon: "FaBrain",
    matches: ["ai"],
    featuredTitle: "Put AI to work in your business.",
    featuredDescription: "Explore practical ways to connect AI with the tools and workflows you already use.",
    featuredPath: "/contact?service=ai-integration",
    featuredLink: "Discuss AI solutions",
  },
  {
    id: "commerce",
    title: "Commerce & Marketplaces",
    icon: "FaShoppingBag",
    matches: ["e-commerce", "shopify", "amazon", "e-bay"],
    featuredTitle: "Make every channel work harder.",
    featuredDescription: "Build better shopping experiences and grow your presence across leading marketplaces.",
    featuredPath: "/services/e-commerce",
    featuredLink: "Explore commerce",
  },
  {
    id: "growth",
    title: "Digital Growth",
    icon: "FaChartLine",
    matches: ["seo", "social-media"],
    featuredTitle: "Connect with the people who matter.",
    featuredDescription: "Build visibility, reach the right audience, and create momentum for your business.",
    featuredPath: "/services/seo",
    featuredLink: "Explore digital growth",
  },
  {
    id: "systems",
    title: "Business Systems & Hosting",
    icon: "FaServer",
    matches: ["erp", "server-hosting"],
    featuredTitle: "Technology that keeps business moving.",
    featuredDescription: "Support essential operations with connected systems and dependable infrastructure.",
    featuredPath: "/services/erp",
    featuredLink: "Explore business systems",
  },
];

const CATEGORY_GROUP = {
  development: "development",
  design: "development",
  ecommerce: "commerce",
  commerce: "commerce",
  marketing: "growth",
  growth: "growth",
  ai: "ai",
  systems: "systems",
};

const SERVICE_SUMMARIES = {
  "design-development": "Digital experiences and software built around your business.",
  "mobile-app": "Mobile applications designed for customers and teams.",
  erp: "Connected systems to simplify and scale business operations.",
  "e-commerce": "Online stores and commerce experiences made to convert.",
  shopify: "Shopify stores, integrations, and ongoing growth support.",
  amazon: "Marketplace strategy and support to grow your Amazon business.",
  "e-bay": "eBay store setup, management, and marketplace growth.",
  seo: "Search visibility and organic growth for your business.",
  "social-media": "Social strategy and content that builds your audience.",
  "server-hosting": "Reliable hosting and infrastructure for your digital products.",
  "ai-integration": "Connect AI capabilities with your products, tools, and business workflows.",
  "ai-automation": "Use AI to streamline repetitive tasks and improve everyday processes.",
};

function getServicePathKey(path = "") {
  return path.replace(/^\/services\//, "").replace(/^\//, "").toLowerCase();
}

function getServiceSummary(service) {
  const cleaned = cleanDescription(service.description);
  return cleaned || SERVICE_SUMMARIES[getServicePathKey(service.path)] || "Explore how this service can support your business.";
}

const COMPANY_LINKS = [
  { title: "About A2IT", path: "/about", description: "Get to know our team and how we work." },
  { title: "Careers", path: "/careers", description: "Explore opportunities to grow your career with A2IT." },
  { title: "Case Studies", path: "/case-studies", description: "See how we solve client challenges and deliver measurable results." },
  { title: "Ideas & insights", path: "/blog", description: "Read our latest articles and perspectives." },
  { title: "Contact our team", path: "/contact", description: "Tell us about your goals and project." },
];

function DropdownChevron({ open }) {
  return (
    <IoIosArrowDown
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    />
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const navRef = useRef(null);
  const closeTimer = useRef(null);
  const [services, setServices] = useState([...FALLBACK_SERVICES, ...EXTRA_MENU_SERVICES]);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [openMobileMenu, setOpenMobileMenu] = useState(null);
  const [selectedServiceGroup, setSelectedServiceGroup] = useState("development");
  const [serviceDirection, setServiceDirection] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [solutionColumns, setSolutionColumns] = useState(SOLUTION_COLUMNS);
  const reduceMotion = useReducedMotion();
  const isHomeHero = isHomePage && !isScrolled;

  const hideNavbar = pathname === "/promotions/website/";

  useEffect(() => {
    let active = true;
    fetchPublicServices().then((data) => {
      if (active && data.length > 0) {
        const combined = [
          ...data.map(({ title, path, icon, description, category }) => ({ title, path, icon, description, category })),
          ...EXTRA_MENU_SERVICES,
        ];
        const seenTitles = new Set();
        setServices(combined.filter((service) => {
          const titleKey = service.title?.trim().toLowerCase();
          if (!titleKey || seenTitles.has(titleKey)) return false;
          seenTitles.add(titleKey);
          return true;
        }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchSolutions({ signal: controller.signal })
      .then((items) => {
        if (!Array.isArray(items) || items.length === 0) return;
        setSolutionColumns(
          buildSolutionGroups(items).map((group) => ({
            title: group.navTitle,
            items: group.items.map((item) => ({
              title: item.title,
              description: item.description,
              path: `/solutions/#${item.key}`,
            })),
          })),
        );
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDesktopMenu(null);
        setMobileMenuOpen(false);
        setOpenMobileMenu(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!pathname) return;
    setOpenDesktopMenu(null);
    setMobileMenuOpen(false);
    setOpenMobileMenu(null);
  }, [pathname]);

  const normalizePath = (value) =>
    String(value || "").split("?")[0].replace(/\/+$/, "") || "/";

  const isActive = (path) =>
    Boolean(pathname) && normalizePath(path) === normalizePath(pathname);
  const servicesActive = pathname?.startsWith("/services");
  const solutionActive = pathname?.startsWith("/solutions");
  const companyActive = COMPANY_LINKS.some(({ path }) => isActive(path));

  const openMenu = (menu) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDesktopMenu(menu);
  };

  const delayCloseMenu = () => {
    closeTimer.current = setTimeout(() => setOpenDesktopMenu(null), 260);
  };

  const closeMenus = () => {
    setOpenDesktopMenu(null);
    setOpenMobileMenu(null);
    setMobileMenuOpen(false);
  };

  const linkClass = (active) =>
    isHomeHero
      ? `text-white/90 transition-colors duration-200 hover:text-white ${active ? "font-semibold text-white" : ""}`
      : `transition-colors duration-200 hover:text-[#006dff] ${active ? "font-semibold text-[#006dff]" : "text-slate-600"}`;

  const renderServiceLinks = (mobile = false) => {
    const activePaths = new Set();
    return services.map(({ title, path, icon }, index) => {
      const pathKey = normalizePath(path);
      const active = isActive(path) && !activePaths.has(pathKey);
      if (active) activePaths.add(pathKey);
      return (
        <Link
          href={path}
          key={`${path || "service"}-${index}`}
          onClick={closeMenus}
          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 hover:text-[#006dff] ${
            active ? "bg-blue-50 font-semibold text-[#006dff]" : "text-slate-700"
          } ${mobile ? "text-sm" : "text-[15px]"}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-100">
            <ServiceIcon name={icon} />
          </span>
          {title}
        </Link>
      );
    });
  };

  const allMenuServices = [...services, ...EXTRA_MENU_SERVICES].filter((service, index, all) => {
    const identity = (service.title || service.menuKey || service.path || "").trim().toLowerCase();
    return all.findIndex((candidate) =>
      (candidate.title || candidate.menuKey || candidate.path || "").trim().toLowerCase() === identity,
    ) === index;
  });

  const groupedServices = SERVICE_GROUPS.map((group, groupIndex) => {
    const groupItems = allMenuServices.filter((service) => {
      const key = getServicePathKey(service.path);
      const configuredGroup = SERVICE_GROUPS.findIndex((candidate) => candidate.id === service.menuGroup);
      const categoryGroupId = CATEGORY_GROUP[String(service.category || "").trim().toLowerCase()];
      const categoryGroup = categoryGroupId
        ? SERVICE_GROUPS.findIndex((candidate) => candidate.id === categoryGroupId)
        : -1;
      const groupForService = configuredGroup >= 0
        ? configuredGroup
        : categoryGroup >= 0
          ? categoryGroup
          : SERVICE_GROUPS.findIndex((candidate) => candidate.matches.some((match) => key.includes(match)));
      return (groupForService < 0 ? SERVICE_GROUPS.length - 1 : groupForService) === groupIndex;
    }).sort((a, b) => (a.menuOrder ?? 10) - (b.menuOrder ?? 10));
    const seenServices = new Set();
    return {
      ...group,
      services: groupItems.filter((service) => {
        const key = (service.menuKey || service.path || service.title || "").trim().toLowerCase();
        if (seenServices.has(key)) return false;
        seenServices.add(key);
        return true;
      }),
    };
  });
  const activeServiceGroup = groupedServices.find((group) => group.id === selectedServiceGroup) || groupedServices[0];

  const selectServiceGroup = (groupId) => {
    if (groupId === selectedServiceGroup) return;
    const currentIndex = SERVICE_GROUPS.findIndex((group) => group.id === selectedServiceGroup);
    const nextIndex = SERVICE_GROUPS.findIndex((group) => group.id === groupId);
    setServiceDirection(nextIndex >= currentIndex ? 1 : -1);
    setSelectedServiceGroup(groupId);
  };

  if (hideNavbar) return null;

  return (
    <nav
      ref={navRef}
      className={`public-navbar ${isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"} ${isHomeHero ? "home-hero-navbar" : ""} z-50 flex items-center justify-between border-b px-5 py-3.5 font-sans font-medium backdrop-blur-2xl transition-all duration-300 sm:px-8 lg:px-10 ${
        isHomeHero
          ? "border-white/15 bg-[#07111f]/45 text-white shadow-none"
          : "border-blue-100 bg-[#EFF6FF] text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
      }`}
    >
      <Link href="/" onClick={closeMenus} className="flex shrink-0 items-center">
        <Logo />
      </Link>

      <ul className="relative hidden items-center gap-7 text-[15px] font-medium lg:flex xl:gap-9">
        <li>
          <Link href="/" className={linkClass(isActive("/"))}>
            Home
          </Link>
        </li>

        <li
          className="relative"
          onMouseEnter={() => openMenu("services")}
          onMouseLeave={delayCloseMenu}
        >
          <Link
            href="/services/"
            className={`${linkClass(servicesActive)} inline-flex items-center gap-1.5`}
          >
            Services
            <DropdownChevron open={openDesktopMenu === "services"} />
          </Link>
        </li>

        <li
          className="relative"
          onMouseEnter={() => openMenu("solutions")}
          onMouseLeave={delayCloseMenu}
        >
          <Link
            href="/solutions/"
            className={`${linkClass(solutionActive)} inline-flex items-center gap-1.5`}
          >
            Solutions <DropdownChevron open={openDesktopMenu === "solutions"} />
          </Link>
        </li>

        <li>
          <Link href="/portfolio" className={linkClass(isActive("/portfolio"))}>
            Our Work
          </Link>
        </li>

        <li
          className="relative"
          onMouseEnter={() => openMenu("company")}
          onMouseLeave={delayCloseMenu}
        >
          <button
            type="button"
            aria-expanded={openDesktopMenu === "company"}
            onClick={() => setOpenDesktopMenu(openDesktopMenu === "company" ? null : "company")}
            className={`${linkClass(companyActive)} inline-flex items-center gap-1.5`}
          >
            Company <DropdownChevron open={openDesktopMenu === "company"} />
          </button>
        </li>
      </ul>

      <AnimatePresence initial={false}>
        {openDesktopMenu === "services" && (
        <motion.div
          key="services-mega-menu"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          onMouseEnter={() => openMenu("services")}
          onMouseLeave={delayCloseMenu}
          className="public-mega-menu absolute left-1/2 top-full z-50 mt-3 hidden max-h-[calc(100vh-96px)] min-h-[430px] w-[calc(100vw-3rem)] max-w-[1280px] -translate-x-1/2 grid-cols-[minmax(220px,0.9fr)_minmax(0,1.8fr)_minmax(240px,0.95fr)] overflow-y-auto overscroll-contain [scrollbar-gutter:stable] rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] lg:grid"
        >
          <div className="space-y-3 border-r border-slate-200 p-5 lg:p-6">
            {groupedServices.map((group) => {
              const selected = selectedServiceGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onFocus={() => selectServiceGroup(group.id)}
                  onClick={() => selectServiceGroup(group.id)}
                  aria-pressed={selected}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-300 ${
                    selected
                      ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-900/10"
                      : "border-slate-200 bg-white text-slate-950 hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-white text-blue-700" : "border border-slate-200 bg-white text-blue-700 shadow-sm"}`}>
                    <ServiceIcon name={group.icon} className="h-5 w-5" />
                  </span>
                  <span className="pt-1 text-sm font-semibold leading-5">{group.title}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait" initial={false} custom={serviceDirection}>
            <motion.section
              key={`services-list-${activeServiceGroup.id}`}
              custom={serviceDirection}
              variants={{
                enter: (direction) => ({ opacity: 0, x: reduceMotion ? 0 : direction * 24 }),
                center: { opacity: 1, x: 0 },
                exit: (direction) => ({ opacity: 0, x: reduceMotion ? 0 : direction * -18 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[365px] border-r border-slate-200 px-5 py-7 lg:px-6"
            >
              <p className="mb-4 text-[11px] font-medium tracking-[0.08em] text-slate-500">
                {activeServiceGroup.services.length} AVAILABLE SERVICES
              </p>
              <div className="grid grid-cols-2 border-l border-t border-slate-200">
                {(() => {
                  const activePaths = new Set();
                  return activeServiceGroup.services.map((service) => {
                    const pathKey = normalizePath(service.path);
                    const active = isActive(service.path) && !activePaths.has(pathKey);
                    if (active) activePaths.add(pathKey);
                    return (
                      <Link
                        key={service.menuKey || service.path || service.title}
                        href={service.path}
                        onClick={closeMenus}
                        className={`group min-h-[136px] border-b border-r border-slate-200 px-3 py-3 transition hover:bg-slate-50 ${active ? "bg-blue-50/70" : ""}`}
                      >
                        <span className="flex items-start justify-between gap-2">
                          <span className={`block text-sm font-medium leading-5 ${active ? "text-blue-700" : "text-slate-950"}`}>
                            {service.title}
                          </span>
                          <FiArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 translate-x-1 text-blue-700 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                        </span>
                        <span className="mt-1 block text-xs leading-[18px] text-slate-600">
                          {getServiceSummary(service)}
                        </span>
                      </Link>
                    );
                  });
                })()}
              </div>
            </motion.section>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.aside
              key={`featured-${activeServiceGroup.id}`}
              initial={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center px-6 py-9 lg:px-7"
            >
              <p className="text-xs font-medium tracking-[0.08em] text-slate-500">FEATURED CAPABILITY</p>
              <h2 className="mt-4 text-[22px] font-semibold leading-tight tracking-tight text-slate-950">
                {activeServiceGroup.featuredTitle}
              </h2>
              <p className="mt-4 text-[13px] leading-5 text-slate-600">
                {activeServiceGroup.featuredDescription}
              </p>
              <Link
                href={activeServiceGroup.featuredPath}
                onClick={closeMenus}
                className="group mt-6 inline-flex w-fit items-center gap-3 border-b border-blue-600 pb-1 text-[13px] font-medium text-blue-700 hover:text-blue-800"
              >
                {activeServiceGroup.featuredLink}
                <FiArrowRight aria-hidden="true" className="translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
              </Link>
            </motion.aside>
          </AnimatePresence>
        </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {openDesktopMenu === "solutions" && (
        <motion.div
          key="solutions-mega-menu"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          onMouseEnter={() => openMenu("solutions")}
          onMouseLeave={delayCloseMenu}
          className="public-mega-menu absolute left-1/2 top-full z-50 mt-3 hidden h-[calc(100vh-100px)] min-h-[360px] max-h-[720px] w-[calc(100vw-3rem)] max-w-[1280px] -translate-x-1/2 grid-cols-[3fr_1.15fr] grid-rows-[min-content] overflow-y-scroll overscroll-contain [scrollbar-gutter:stable] rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] lg:grid"
        >
          <div className="grid grid-cols-3">
            {solutionColumns.map((column) => (
              <section key={column.title} className="border-r border-slate-200 last:border-r-0">
                <h2 className="px-5 pb-3 pt-6 text-[11px] font-medium tracking-[0.08em] text-slate-500 lg:px-6">
                  {column.title}
                </h2>
                <div className="mx-3 border-l border-t border-slate-200">
                  {column.items.map((item) => (
                    <Link
                      key={`${column.title}-${item.title}`}
                      href={item.path}
                      onClick={closeMenus}
                      className="group block min-h-[98px] border-b border-r border-slate-200 px-4 py-3.5 transition hover:bg-slate-50"
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="block text-sm font-medium leading-5 text-slate-950">{item.title}</span>
                        <FiArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 translate-x-1 text-blue-700 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                      </span>
                      <span className="mt-1 block text-xs leading-[18px] text-slate-600">{item.description}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <aside className="flex flex-col justify-center border-l border-slate-200 bg-slate-50/70 px-6 py-8 lg:px-7">
            <p className="text-[11px] font-medium tracking-[0.08em] text-slate-500">FEATURED SOLUTION</p>
            <h2 className="mt-4 text-[22px] font-semibold leading-tight tracking-tight text-slate-950">
              Technology that fits the way you work.
            </h2>
            <p className="mt-4 text-[13px] leading-5 text-slate-600">
              Bring your business goals, customer needs, and existing tools together with a solution designed around you.
            </p>
            <Link
              href="/contact"
              onClick={closeMenus}
              className="group mt-6 inline-flex w-fit items-center gap-2 border-b border-blue-600 pb-1 text-[13px] font-medium text-blue-700 hover:text-blue-800"
            >
              Discuss a solution
              <FiArrowRight aria-hidden="true" className="translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
            </Link>
            <Link
              href="/solutions/"
              onClick={closeMenus}
              className="group mt-3 inline-flex w-fit items-center gap-2 border-b border-slate-300 pb-1 text-[13px] font-medium text-slate-700 hover:text-blue-700"
            >
              View all solutions
              <FiArrowRight aria-hidden="true" className="translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
            </Link>
          </aside>
        </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {openDesktopMenu === "company" && (
        <motion.div
          key="company-mega-menu"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          onMouseEnter={() => openMenu("company")}
          onMouseLeave={delayCloseMenu}
          className="public-mega-menu absolute left-1/2 top-full z-50 mt-3 hidden max-h-[calc(100vh-96px)] w-[calc(100vw-3rem)] max-w-[1280px] -translate-x-1/2 grid-cols-[1fr_1.5fr] overflow-y-auto overscroll-contain [scrollbar-gutter:stable] rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] lg:grid"
        >
          <aside className="flex flex-col justify-center border-r border-slate-200 bg-slate-50 px-8 py-9 lg:px-10">
            <p className="text-[11px] font-medium tracking-[0.08em] text-slate-500">THE COMPANY</p>
            <h2 className="mt-4 text-[22px] font-semibold leading-tight tracking-tight text-slate-950">
              People and technology, working together.
            </h2>
            <p className="mt-4 text-[13px] leading-5 text-slate-600">
              Meet the team behind A2IT, explore our latest thinking, or start a conversation about what you’re building.
            </p>
            <Link
              href="/about"
              onClick={closeMenus}
              className="group mt-6 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-blue-700 hover:text-blue-800"
            >
              Get to know A2IT
              <FiArrowRight aria-hidden="true" className="translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
            </Link>
          </aside>
          <div className="grid grid-cols-2 content-center gap-3 p-5 lg:p-6">
            {COMPANY_LINKS.map(({ title, path, description }) => (
              <Link
                key={path}
                href={path}
                onClick={closeMenus}
                className={`group flex min-h-32 flex-col rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-slate-50 ${
                  isActive(path) ? "border-blue-200 bg-blue-50/60" : ""
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className={`block text-sm font-semibold ${isActive(path) ? "text-blue-700" : "text-slate-950"}`}>
                    {title}
                  </span>
                  <FiArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 translate-x-1 text-blue-700 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                </span>
                <span className="mt-2 block text-xs leading-[18px] text-slate-600">
                    {description}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
        )}
      </AnimatePresence>

      <Link
        href="/contact"
        onClick={closeMenus}
        className={`group hidden items-center gap-2 rounded-full px-5 py-3 text-base leading-[22.5px] font-semibold shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 lg:flex ${
          isHomeHero ? "bg-white text-slate-950 hover:bg-blue-50" : "bg-blue-700 text-white hover:bg-blue-800"
        }`}
      >
        Let’s Talk
        <FiArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>

      <button
        type="button"
        aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileMenuOpen}
        onClick={() => {
          setMobileMenuOpen((open) => !open);
          setOpenMobileMenu(null);
        }}
        className={`rounded-lg p-2 transition hover:bg-slate-100/15 lg:hidden ${isHomeHero ? "text-white" : "text-slate-700"}`}
      >
        {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {mobileMenuOpen && (
        <div className="absolute left-0 top-full z-40 w-full border-t border-slate-200 bg-white px-6 py-4 text-slate-800 shadow-xl lg:hidden">
          <Link href="/" onClick={closeMenus} className="block py-3 text-base hover:text-blue-700">
            Home
          </Link>

          <div className="border-t border-slate-100">
            <div className="flex w-full items-center justify-between">
              <Link href="/services/" onClick={closeMenus} className="py-3 text-base hover:text-blue-700">
                Services
              </Link>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={openMobileMenu === "services"}
                onClick={() => setOpenMobileMenu(openMobileMenu === "services" ? null : "services")}
                className="px-2 py-3"
              >
                <DropdownChevron open={openMobileMenu === "services"} />
              </button>
            </div>
            {openMobileMenu === "services" && (
              <div className="space-y-1 pb-3">{renderServiceLinks(true)}</div>
            )}
          </div>

          <div className="border-t border-slate-100">
            <div className="flex w-full items-center justify-between">
              <Link href="/solutions/" onClick={closeMenus} className="py-3 text-base hover:text-blue-700">
                Solutions
              </Link>
              <button
                type="button"
                aria-label="Toggle solutions menu"
                aria-expanded={openMobileMenu === "solutions"}
                onClick={() => setOpenMobileMenu(openMobileMenu === "solutions" ? null : "solutions")}
                className="px-2 py-3"
              >
                <DropdownChevron open={openMobileMenu === "solutions"} />
              </button>
            </div>
            {openMobileMenu === "solutions" && (
              <div className="max-h-[55vh] space-y-4 overflow-y-auto pb-4 pl-3 pr-1">
                {solutionColumns.map((column) => (
                  <section key={column.title}>
                    <p className="mb-1 text-[11px] font-semibold tracking-[0.08em] text-slate-500">{column.title}</p>
                    <div className="space-y-1">
                      {column.items.map((item) => (
                        <Link
                          key={`${column.title}-${item.title}`}
                          href={item.path}
                          onClick={closeMenus}
                          className="block rounded-lg px-2 py-2 hover:bg-slate-50"
                        >
                          <span className="block text-sm font-medium text-slate-900">{item.title}</span>
                          <span className="mt-0.5 block text-xs leading-5 text-slate-600">{item.description}</span>
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>

          <Link href="/portfolio" onClick={closeMenus} className="block border-t border-slate-100 py-3 text-base hover:text-blue-700">
            Our Work
          </Link>

          <div className="border-t border-slate-100">
            <button
              type="button"
              aria-expanded={openMobileMenu === "company"}
              onClick={() => setOpenMobileMenu(openMobileMenu === "company" ? null : "company")}
              className="flex w-full items-center justify-between py-3 text-base hover:text-blue-700"
            >
              Company <DropdownChevron open={openMobileMenu === "company"} />
            </button>
            {openMobileMenu === "company" && (
              <div className="space-y-1 pb-3">
                {COMPANY_LINKS.map(({ title, path }) => (
                  <Link
                    key={path}
                    href={path}
                    onClick={closeMenus}
                    className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50 hover:text-blue-700 ${
                      isActive(path) ? "font-semibold text-blue-700" : "text-slate-700"
                    }`}
                  >
                    {title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            onClick={closeMenus}
            className="group mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-4 py-3 text-base leading-[22.5px] font-semibold text-white transition hover:bg-blue-800"
          >
            Let’s Talk
            <FiArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </nav>
  );
}
