import { fallbackSolutionItems } from "@/lib/solutions";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchSolutions(options = {}) {
  try {
    const response = await fetch(`${API}/api/solutions`, {
      next: { revalidate: 60 },
      ...options,
    });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.solutions) && data.solutions.length > 0
      ? data.solutions
      : fallbackSolutionItems();
  } catch {
    return fallbackSolutionItems();
  }
}
