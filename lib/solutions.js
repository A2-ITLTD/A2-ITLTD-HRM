export const SOLUTION_GROUPS = [
  {
    id: "digital-platforms",
    navTitle: "DIGITAL PLATFORMS",
    title: "Digital platforms",
    eyebrow: "Build and scale",
    headline: "Platforms built around the way your business works.",
    description:
      "Websites, web applications, and mobile products designed to be useful from day one and flexible enough to grow with you.",
    icon: "FaLaptopCode",
    items: [
      {
        key: "custom-web-development",
        title: "Custom Web Development",
        description: "Websites and web applications shaped around your business.",
        path: "/contact?solution=custom-web-development",
      },
      {
        key: "software-development",
        title: "Software Development",
        description: "Purpose-built software for your products and workflows.",
        path: "/contact?solution=software-development",
      },
      {
        key: "mobile-applications",
        title: "Mobile Applications",
        description: "Mobile experiences for your customers and teams.",
        path: "/services/mobile-app",
      },
      {
        key: "edtech-platforms",
        title: "EdTech Platforms",
        description: "Digital learning experiences for education and training.",
        path: "/contact?solution=edtech-platforms",
      },
    ],
  },
  {
    id: "commerce-marketplaces",
    navTitle: "COMMERCE & MARKETPLACES",
    title: "Commerce & marketplaces",
    eyebrow: "Sell everywhere",
    headline: "Commerce experiences that turn visits into customers.",
    description:
      "Stores, storefronts, and marketplace accounts built to make buying simple and give you room to reach new audiences.",
    icon: "FaShoppingBag",
    items: [
      {
        key: "ecommerce-solutions",
        title: "eCommerce Solutions",
        description: "Online stores designed to support your business growth.",
        path: "/services/e-commerce",
      },
      {
        key: "shopify-solutions",
        title: "Shopify Solutions",
        description: "Shopify storefronts, integrations, and improvements.",
        path: "/services/shopify",
      },
      {
        key: "amazon-marketplace",
        title: "Amazon Marketplace",
        description: "Support for launching and growing on Amazon.",
        path: "/services/amazon",
      },
      {
        key: "ebay-marketplace",
        title: "eBay Marketplace",
        description: "Marketplace setup and growth support for eBay.",
        path: "/services/e-bay",
      },
    ],
  },
  {
    id: "business-systems-ai",
    navTitle: "BUSINESS SYSTEMS & AI",
    title: "Business systems & AI",
    eyebrow: "Work smarter",
    headline: "Systems and intelligence that keep work moving.",
    description:
      "Connected business systems, practical AI, and reliable infrastructure that make everyday operations easier.",
    icon: "FaCog",
    items: [
      {
        key: "erp-business-systems",
        title: "ERP & Business Systems",
        description: "Connected systems to support your business operations.",
        path: "/services/erp",
      },
      {
        key: "ai-integration",
        title: "AI Integration",
        description: "Connect AI capabilities with your tools and workflows.",
        path: "/contact?solution=ai-integration",
      },
      {
        key: "ai-automation",
        title: "AI Automation",
        description: "Streamline repetitive work with practical AI workflows.",
        path: "/contact?solution=ai-automation",
      },
      {
        key: "cloud-hosting",
        title: "Cloud & Hosting",
        description: "Hosting and infrastructure for your digital products.",
        path: "/services/server-hosting",
      },
    ],
  },
];

export const GROUP_META = {
  "digital-platforms": {
    navTitle: "DIGITAL PLATFORMS",
    title: "Digital platforms",
    eyebrow: "Build and scale",
    headline: "Platforms built around the way your business works.",
    description:
      "Websites, web applications, and mobile products designed to be useful from day one and flexible enough to grow with you.",
    icon: "FaLaptopCode",
  },
  "commerce-marketplaces": {
    navTitle: "COMMERCE & MARKETPLACES",
    title: "Commerce & marketplaces",
    eyebrow: "Sell everywhere",
    headline: "Commerce experiences that turn visits into customers.",
    description:
      "Stores, storefronts, and marketplace accounts built to make buying simple and give you room to reach new audiences.",
    icon: "FaShoppingBag",
  },
  "business-systems-ai": {
    navTitle: "BUSINESS SYSTEMS & AI",
    title: "Business systems & AI",
    eyebrow: "Work smarter",
    headline: "Systems and intelligence that keep work moving.",
    description:
      "Connected business systems, practical AI, and reliable infrastructure that make everyday operations easier.",
    icon: "FaCog",
  },
};

const prettyGroup = (id) =>
  String(id || "other")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export function fallbackSolutionItems() {
  return SOLUTION_GROUPS.flatMap((group) =>
    group.items.map((item, index) => ({
      key: item.key,
      groupId: group.id,
      title: item.title,
      description: item.description,
      icon: SOLUTION_ICONS_BY_KEY[item.key] || "Sparkles",
      path: item.path,
      order: index,
    })),
  );
}

export function buildSolutionGroups(solutions = [], groups = []) {
  const grouped = new Map();
  solutions.forEach((item) => {
    const groupId = String(item.groupId || "other");
    if (!grouped.has(groupId)) grouped.set(groupId, []);
    grouped.get(groupId).push(item);
  });

  const groupOrder = new Map(
    groups.map((group, index) => [
      String(group.groupId || ""),
      Number.isFinite(Number(group.order)) ? Number(group.order) : index,
    ]),
  );

  return [...grouped.entries()]
    .sort(([a], [b]) => (groupOrder.get(a) ?? 99) - (groupOrder.get(b) ?? 99))
    .map(([id, items]) => {
      const dbGroup = groups.find((group) => String(group.groupId || "") === id);
      const meta = dbGroup
        ? {
            navTitle: dbGroup.navTitle || id.toUpperCase(),
            title: dbGroup.title || prettyGroup(id),
            eyebrow: dbGroup.eyebrow || "Solutions",
            headline: dbGroup.headline || `${prettyGroup(id)} for your business.`,
            description: dbGroup.description || "",
            icon: dbGroup.icon || "Sparkles",
          }
        : GROUP_META[id] || {
            navTitle: id.toUpperCase(),
            title: prettyGroup(id),
            eyebrow: "Solutions",
            headline: `${prettyGroup(id)} for your business.`,
            description: "",
            icon: "Sparkles",
          };
      return {
        id,
        ...meta,
        items: items
          .slice()
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((item) => ({
            key: item.key || String(item.title || "solution").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
            title: item.title || "Solution",
            description: item.description || "",
            icon: item.icon || "Sparkles",
            path: item.path || "/contact",
          })),
      };
    });
}

export const SOLUTION_ICONS_BY_KEY = {
  "custom-web-development": "Code2",
  "software-development": "Layers",
  "mobile-applications": "Smartphone",
  "edtech-platforms": "GraduationCap",
  "ecommerce-solutions": "ShoppingBag",
  "shopify-solutions": "Store",
  "amazon-marketplace": "Package",
  "ebay-marketplace": "ShoppingCart",
  "erp-business-systems": "Server",
  "ai-integration": "Brain",
  "ai-automation": "Bot",
  "cloud-hosting": "Cloud",
};

export const SOLUTION_COLUMNS = SOLUTION_GROUPS.map(({ navTitle, items }) => ({
  title: navTitle,
  items: items.map(({ title, description, key }) => ({
    title,
    description,
    path: `/solutions/#${key}`,
  })),
}));

export const SOLUTION_FAQS = [
  {
    q: "What kinds of businesses do these solutions suit?",
    a: "We work with startups, growing businesses, and established teams across eCommerce, education, logistics, and professional services. Every solution is scoped around your goals rather than a fixed template.",
  },
  {
    q: "Can you combine more than one solution?",
    a: "Yes. Many projects combine a platform with commerce, a business system, or AI automation. Tell us what you need and we’ll shape the right mix.",
  },
  {
    q: "How do I see examples of your work?",
    a: "Browse our case studies for the story behind each project, or visit our portfolio to see the full range of work.",
  },
  {
    q: "How do we get started?",
    a: "Open the contact form and tell us about your goal. We’ll set up a conversation, agree a scope, and share a clear plan before any work begins.",
  },
];
