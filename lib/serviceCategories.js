export const PREFERRED_CATEGORY_ORDER = [
  "development",
  "design",
  "ai",
  "marketing",
  "ecommerce",
  "systems",
];

export function sortServiceCategories(categories = []) {
  return [...categories].sort((a, b) => {
    const aOrder = Number.isFinite(Number(a?.order)) ? Number(a.order) : null;
    const bOrder = Number.isFinite(Number(b?.order)) ? Number(b.order) : null;
    if (aOrder !== null && bOrder !== null && aOrder !== bOrder) {
      return aOrder - bOrder;
    }

    const aIndex = PREFERRED_CATEGORY_ORDER.indexOf(String(a?.name || "").toLowerCase());
    const bIndex = PREFERRED_CATEGORY_ORDER.indexOf(String(b?.name || "").toLowerCase());
    if (aIndex !== -1 && bIndex !== -1 && aIndex !== bIndex) {
      return aIndex - bIndex;
    }

    return String(a?.displayName || a?.name || "").localeCompare(
      String(b?.displayName || b?.name || ""),
    );
  });
}
