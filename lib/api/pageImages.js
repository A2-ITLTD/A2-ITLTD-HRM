const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const DEFAULT_PAGE_IMAGES = {
  careersHero: "/A2IT%20Office%20Celebration%20with%20Confetti.png",
  careersSharedProgress: "/for%20career.jpg",
  aboutHero: "/assets/AboutImg/teamBg.jpg",
  aboutTeamPortrait: "/Modern%20A2IT%20Team%20Lounge%20Portrait.png",
};

export async function fetchPageImages(options = {}) {
  try {
    const response = await fetch(`${API_URL}/api/page-images`, {
      next: { revalidate: 60 },
      ...options,
    });
    const data = await response.json();
    if (!response.ok || !data.images) return DEFAULT_PAGE_IMAGES;
    return { ...DEFAULT_PAGE_IMAGES, ...data.images };
  } catch {
    return DEFAULT_PAGE_IMAGES;
  }
}
