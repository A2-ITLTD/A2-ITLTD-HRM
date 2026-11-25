const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchJobs(options = {}) {
  try {
    const response = await fetch(`${API_URL}/api/jobs`, {
      cache: "no-store",
      ...options,
    });
    const data = await response.json();
    return response.ok && Array.isArray(data.jobs) ? data.jobs : [];
  } catch {
    return [];
  }
}

export async function fetchJobBySlug(slug, options = {}) {
  if (!slug) return null;
  try {
    const response = await fetch(`${API_URL}/api/jobs/${slug}`, {
      cache: "no-store",
      ...options,
    });
    const data = await response.json();
    return response.ok && data.success ? data.job : null;
  } catch {
    return null;
  }
}
