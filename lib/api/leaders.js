const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchLeaders() {
  try {
    const response = await fetch(`${API_URL}/api/leaders`, {
      next: { revalidate: 60 },
    });
    const data = await response.json();
    if (!response.ok || !data.success) return [];
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    console.error("Failed to load leadership team", error);
    return [];
  }
}
