import { fetchPublicServices } from "@/lib/api/services";

export const FALLBACK_CATEGORIES = [
  { name: "development", displayName: "Development" },
  { name: "ecommerce", displayName: "eCommerce" },
  { name: "marketing", displayName: "Marketing" },
  { name: "design", displayName: "Design" },
  { name: "systems", displayName: "Systems" },
];

export const FALLBACK_SERVICES = [
  {
    title: "Design & Development",
    path: "/services/design-development",
    icon: "FaLaptopCode",
    category: "development",
    description: "Custom websites, web applications, and digital products built around your business goals.",
    features: ["Responsive design", "Modern frameworks", "SEO-ready builds", "Ongoing support"],
  },
  {
    title: "E-Commerce",
    path: "/services/e-commerce",
    icon: "FaCartShopping",
    category: "ecommerce",
    description: "Online stores and commerce experiences that make it easy for customers to buy.",
    features: ["Store design", "Payment integration", "Inventory tools", "Conversion optimisation"],
  },
  {
    title: "Amazon",
    path: "/services/amazon",
    icon: "FaAmazon",
    category: "ecommerce",
    description: "Listing, advertising, and account management services for Amazon sellers and vendors.",
    features: ["Listing optimisation", "Sponsored ads", "Brand content", "Account management"],
  },
  {
    title: "Shopify",
    path: "/services/shopify",
    icon: "FaShopify",
    category: "ecommerce",
    description: "Shopify storefronts, custom themes, and apps tailored to how your business sells.",
    features: ["Theme development", "App integration", "Store migration", "Performance tuning"],
  },
  {
    title: "ERP System Development",
    path: "/services/erp",
    icon: "FaVectorSquare",
    category: "systems",
    description: "Business systems that bring operations, data, and reporting into one place.",
    features: ["Workflow automation", "Custom modules", "Reporting dashboards", "System integration"],
  },
  {
    title: "SEO / SEM / PPC",
    path: "/services/seo",
    icon: "FaSearch",
    category: "marketing",
    description: "Search and paid-media strategies that bring the right visitors to your site.",
    features: ["Technical SEO", "Keyword strategy", "Paid campaigns", "Performance reporting"],
  },
  {
    title: "Server and Hosting Services",
    path: "/services/server-hosting",
    icon: "FaServer",
    category: "systems",
    description: "Reliable hosting, monitoring, and infrastructure support for your digital services.",
    features: ["Cloud hosting", "Server setup", "Monitoring", "Backup and security"],
  },
  {
    title: "E-bay",
    path: "/services/e-bay",
    icon: "FaEbay",
    category: "ecommerce",
    description: "eBay store setup, listing optimisation, and marketplace growth support.",
    features: ["Store setup", "Listing optimisation", "Pricing strategy", "Order workflows"],
  },
  {
    title: "Mobile App Development",
    path: "/services/mobile-app",
    icon: "FaMobileAlt",
    category: "development",
    description: "Native and cross-platform mobile apps designed for real-world use.",
    features: ["iOS and Android", "Cross-platform builds", "API integration", "App store support"],
  },
  {
    title: "Social Media",
    path: "/services/social-media",
    icon: "FaBullhorn",
    category: "marketing",
    description: "Content, campaigns, and community management that keep your brand visible.",
    features: ["Content planning", "Paid social", "Community management", "Analytics"],
  },
];

const normalizeCategory = (category) =>
  String(category || "")
    .toLowerCase()
    .replace(/^e-?commerce$/, "ecommerce")
    .replace(/\s+/g, "-");

export function cleanDescription(value) {
  let text = String(value || "").trim();
  if (!text) return "";

  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed.join(", ");
    if (typeof parsed === "string") text = parsed;
  } catch {
    // not JSON — fall through to the fragment cleanup below
  }

  return text
    .replace(/\\"/g, '"')
    .replace(/"\s*,\s*"/g, ", ")
    .replace(/^["']|["']$/g, "")
    .replace(/^\s*,\s*|\s*,\s*$/g, "")
    .trim();
}

export function decorateService(service, index = 0) {
  return {
    ...service,
    order: typeof service.order === "number" ? service.order : index,
    categoryKey: normalizeCategory(service.category),
    features: Array.isArray(service.features) ? service.features : [],
    path: String(service.path || ""),
    title: String(service.title || "Service"),
    description: cleanDescription(service.description),
    icon: String(service.icon || "FaLaptopCode"),
  };
}

export async function getHubServices() {
  const services = await fetchPublicServices();
  const source = services.length > 0 ? services : FALLBACK_SERVICES;
  return source.map(decorateService);
}

export async function getHubCategories(services = []) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/service-categories`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      const categories = Array.isArray(data.categories) ? data.categories : [];
      if (categories.length > 0) return categories;
    }
  } catch {
    // fall through to derived categories
  }

  const labels = new Map(FALLBACK_CATEGORIES.map((item) => [item.name, item.displayName]));
  const used = [...new Set(services.map((service) => service.categoryKey))];
  return used.map((name) => ({
    name,
    displayName: labels.get(name) || name.replace(/[-_]/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
  }));
}
