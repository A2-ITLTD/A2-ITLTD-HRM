const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchSolutionGroups(options = {}) {
  try {
    const response = await fetch(`${API}/api/solution-groups`, {
      next: { revalidate: 60 },
      ...options,
    });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.data) ? data.data : [];
  } catch {
    return [];
  }
}
