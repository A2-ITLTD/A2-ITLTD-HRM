/**
 * Central registry of editable service-page sections.
 *
 * Each entry defines:
 *  - page/label/route : grouping + display for the dashboard
 *  - defaults         : the ORIGINAL hardcoded values (fallback + seed)
 *  - fields           : how the dashboard renders the editor form
 *
 * Field types: "text" | "textarea" | "image" | "list"
 * A "list" field has { itemLabel, fields: [ ...sub-fields ] }.
 *
 * To make another page editable: add an entry here, then swap its component's
 * hardcoded strings for useSectionContent(key, defaults). Nothing else changes.
 */

export const SECTION_SCHEMAS = {
  "amazon-marketing": {
    key: "service--amazon",
    page: "Amazon",
    label: "Amazon — Marketing Services",
    route: "/services/amazon",
    defaults: {
      heroTitle: "Amazon Marketing Services",
      heroDesc:
        "At A2IT, we specialize in providing comprehensive Amazon Marketing Services (AMS) that empower brands to enhance visibility, optimize product listings, and drive conversions.",
      amsHeading: "Understanding Amazon Marketing Services (AMS)",
      amsDesc:
        "Amazon Marketing Services, now integrated into the broader Amazon Ads ecosystem, is a suite of advertising tools designed to help sellers and vendors promote their products on Amazon.",
      coreHeading: "Core Components of A2IT's Amazon Marketing Services",
      cards: [
        {
          title: "Amazon Sponsored Products",
          desc: "Sponsored Products are cost-per-click (CPC) ads that promote individual product listings.",
        },
        {
          title: "Amazon Sponsored Brands",
          desc: "We use audience insights and behavioral data to create personalized ad experiences that drive engagement and conversions.",
        },
      ],
      processHeading: "Our Process",
      steps: [
        {
          title: "Initial Consultation",
          desc: "Share your business objectives and challenges with our team.",
        },
        {
          title: "Account Audit",
          desc: "We conduct a comprehensive review of your Amazon account.",
        },
        {
          title: "Strategy Development",
          desc: "Based on the audit, we craft a tailored marketing strategy.",
        },
      ],
      storiesHeading: "Success Stories",
      stories: [
        {
          title: "MOJO Outdoors",
          desc: "We helped MOJO Outdoors achieve record-setting sales, including a shipped COGS of $606,793.22 in December — a 41.9% increase.",
        },
        {
          title: "Tech Gadgets Inc.",
          desc: "Through optimized Sponsored Products campaigns and A+ Content, we increased visibility and delivered a 30% sales boost.",
        },
      ],
      ctaTitle: "Win More Business With Amazon Marketing Services",
      ctaDesc:
        "At A2IT, we provide comprehensive Amazon Marketing Services that help brands enhance visibility, drive traffic, and increase sales.",
      ctaButton: "Get Started Today",
    },
    fields: [
      { key: "heroTitle", label: "Hero Title", type: "text" },
      { key: "heroDesc", label: "Hero Description", type: "textarea" },
      { key: "amsHeading", label: "AMS Section Heading", type: "text" },
      { key: "amsDesc", label: "AMS Section Text", type: "textarea" },
      { key: "coreHeading", label: "Core Components Heading", type: "text" },
      {
        key: "cards",
        label: "Core Component Cards",
        type: "list",
        itemLabel: "Card",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "desc", label: "Description", type: "textarea" },
        ],
      },
      { key: "processHeading", label: "Process Heading", type: "text" },
      {
        key: "steps",
        label: "Process Steps",
        type: "list",
        itemLabel: "Step",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "desc", label: "Description", type: "textarea" },
        ],
      },
      { key: "storiesHeading", label: "Success Stories Heading", type: "text" },
      {
        key: "stories",
        label: "Success Stories",
        type: "list",
        itemLabel: "Story",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "desc", label: "Description", type: "textarea" },
        ],
      },
      { key: "ctaTitle", label: "CTA Title", type: "text" },
      { key: "ctaDesc", label: "CTA Description", type: "textarea" },
      { key: "ctaButton", label: "CTA Button Label", type: "text" },
    ],
  },
};

export const serviceContentKey = (slug) => `service--${slug}`;

export const SERVICE_CONTENT_FIELDS = [
  { key: "eyebrow", label: "Eyebrow", type: "text" },
  { key: "heroTitle", label: "Hero Title", type: "text" },
  { key: "heroDesc", label: "Hero Description", type: "textarea" },
  { key: "overviewHeading", label: "Overview Heading", type: "text" },
  { key: "overviewBody", label: "Overview Text", type: "textarea" },
  { key: "featuresHeading", label: "Features Heading", type: "text" },
  {
    key: "features",
    label: "Features",
    type: "list",
    itemLabel: "Feature",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
  },
  { key: "processHeading", label: "Process Heading", type: "text" },
  {
    key: "steps",
    label: "Process Steps",
    type: "list",
    itemLabel: "Step",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
  },
  { key: "faqHeading", label: "FAQ Heading", type: "text" },
  {
    key: "faqs",
    label: "Questions",
    type: "list",
    itemLabel: "Question",
    fields: [
      { key: "q", label: "Question", type: "text" },
      { key: "a", label: "Answer", type: "textarea" },
    ],
  },

  { key: "techStackVisible", label: "Show Tech Stack section", type: "toggle" },
  { key: "techStackHeading", label: "Tech Stack Heading", type: "text" },
  { key: "techStackIntro", label: "Tech Stack Intro", type: "textarea" },
  {
    key: "techStack",
    label: "Technologies",
    type: "list",
    itemLabel: "Technology",
    fields: [{ key: "name", label: "Technology", type: "text" }],
  },

  { key: "packagesVisible", label: "Show Packages section", type: "toggle" },
  { key: "packagesHeading", label: "Packages Heading", type: "text" },
  { key: "packagesIntro", label: "Packages Intro", type: "textarea" },
  {
    key: "highlightMiddlePackage",
    label: "Highlight middle package with border",
    type: "toggle",
    onLabel: "Highlighted — click to turn off",
    offLabel: "Not highlighted — click to enable",
  },
  {
    key: "packages",
    label: "Packages",
    type: "list",
    itemLabel: "Package",
    fields: [
      { key: "name", label: "Package Name", type: "text" },
      {
        key: "badge",
        label: "Package Badge",
        type: "badge",
        options: [
          { value: "popular", label: "Most Popular" },
          { value: "value", label: "Best Value" },
        ],
      },
      {
        key: "currency",
        label: "Currency",
        type: "select",
        options: [
          { value: "৳", label: "Tk (৳)" },
          { value: "$", label: "USD ($)" },
          { value: "€", label: "Euro (€)" },
        ],
      },
      { key: "price", label: "Price", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "features", label: "Included (one per line)", type: "textarea" },
    ],
  },

  { key: "testimonialsVisible", label: "Show Testimonials section", type: "toggle" },
  { key: "testimonialsHeading", label: "Testimonials Heading", type: "text" },
  {
    key: "testimonials",
    label: "Testimonials",
    type: "list",
    itemLabel: "Testimonial",
    fields: [
      { key: "quote", label: "Quote", type: "textarea" },
      { key: "name", label: "Client Name", type: "text" },
      { key: "role", label: "Role / Designation", type: "text" },
      { key: "company", label: "Company", type: "text" },
    ],
  },
];

export const SERVICE_CONTENT_DEFAULTS = {
  eyebrow: "What we do",
  heroTitle: "",
  heroDesc: "",
  overviewHeading: "An overview",
  overviewBody: "",
  featuresHeading: "What you get",
  features: [],
  processHeading: "How we work",
  steps: [],
  statsHeading: "Why A2IT",
  stats: [],
  faqHeading: "Frequently asked questions",
  faqs: [],
  relatedHeading: "More services",
  ctaTitle: "Ready to get started?",
  ctaDesc: "",
  ctaButton: "Talk to our team",
  techStackVisible: false,
  techStackHeading: "Our tech stack",
  techStackIntro: "",
  techStack: [],
  packagesVisible: false,
  packagesHeading: "Packages",
  packagesIntro: "",
  highlightMiddlePackage: false,
  packages: [],
  testimonialsVisible: false,
  testimonialsHeading: "What clients say",
  testimonials: [],
};

export function buildServiceSchema(slug, service) {
  return {
    page: "Services",
    label: service?.title ? `${service.title} — Page Content` : `Service — ${slug}`,
    route: `/services/${slug}`,
    defaults: SERVICE_CONTENT_DEFAULTS,
    fields: SERVICE_CONTENT_FIELDS,
  };
}

export const getSectionSchema = (key) => {
  if (SECTION_SCHEMAS[key]) return SECTION_SCHEMAS[key];
  if (typeof key === "string" && key.startsWith("service--")) {
    return buildServiceSchema(key.slice("service--".length));
  }
  return null;
};

// Grouped by page, for the dashboard overview list.
export const getSectionsByPage = (services = []) => {
  const groups = {};
  for (const [key, schema] of Object.entries(SECTION_SCHEMAS)) {
    if (key === "amazon-marketing") continue;
    const page = schema.page || "Other";
    if (!groups[page]) groups[page] = [];
    groups[page].push({ key, ...schema });
  }

  const serviceSections = services
    .filter((service) => typeof service.path === "string" && service.path.startsWith("/services/"))
    .map((service) => {
      const slug = service.path.replace(/^\/services\//, "").replace(/\/$/, "");
      const key = serviceContentKey(slug);
      return { key, ...buildServiceSchema(slug, service) };
    });

  if (serviceSections.length > 0) groups.Services = serviceSections;
  return groups;
};
