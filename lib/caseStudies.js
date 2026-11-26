import { projects as fallbackProjects } from "@/components/data/projects";
import { slugify } from "@/lib/slugify";
import { cachedJson } from "@/lib/api/cachedFetch";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const toArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (value === undefined || value === null || value === "") return [];
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const toImage = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.url || value.secure_url || "";
};

export function normalizeCaseStudy(raw = {}) {
  const title = raw.title || "Untitled project";
  const slug = raw.slug || slugify(title) || String(raw._id || raw.id || "project");
  const image = toImage(raw.image || raw.featuredImage);
  const gallery = toArray(raw.images)
    .map(toImage)
    .filter(Boolean);

  return {
    id: String(raw._id || raw.id || slug),
    slug,
    title,
    description: String(raw.description || ""),
    categories: toArray(raw.category || raw.categories),
    image,
    images: image && !gallery.includes(image) ? [image, ...gallery] : gallery,
    link: String(typeof raw.link === "string" ? raw.link : raw.liveUrl || raw.githubUrl || ""),
    client: String(raw.client || ""),
    duration: String(raw.duration || ""),
    teamSize: String(raw.teamSize || ""),
    role: String(raw.role || ""),
    challenge: String(raw.challenge || ""),
    solution: String(raw.solution || ""),
    result: String(raw.result || raw.results || ""),
    features: toArray(raw.features),
    technologies: toArray(raw.technologies),
    metrics: toArray(raw.metrics)
      .map((metric) => ({
        value: String(metric?.value ?? ""),
        label: String(metric?.label ?? ""),
      }))
      .filter((metric) => metric.value),
  };
}

export async function fetchCaseStudies(cache = "force-cache") {
  try {
    const response = await fetch(`${API}/api/portfolio`, { cache });
    if (response.ok) {
      const data = await response.json();
      const list = data.portfolios || data.data || [];
      if (Array.isArray(list) && list.length > 0) {
        return list.map(normalizeCaseStudy);
      }
    }
  } catch (error) {
    console.warn("Falling back to local portfolio data for case studies:", error?.message || error);
  }
  return fallbackProjects.map(normalizeCaseStudy);
}

export async function fetchCaseStudiesCached() {
  try {
    const data = await cachedJson(`${API}/api/portfolio`);
    const list = data.portfolios || data.data || [];
    if (Array.isArray(list) && list.length > 0) {
      return list.map(normalizeCaseStudy);
    }
  } catch (error) {
    console.warn("Falling back to local portfolio data for case studies:", error?.message || error);
  }
  return fallbackProjects.map(normalizeCaseStudy);
}

export async function getCaseStudies() {
  return fetchCaseStudies("no-store");
}

export function findCaseStudy(studies, slug) {
  return studies.find((study) => study.slug === slug) || null;
}

export function hasFullStory(study) {
  return Boolean(study?.challenge || study?.solution || study?.result);
}
