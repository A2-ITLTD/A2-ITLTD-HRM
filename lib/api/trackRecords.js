const API_URL = process.env.NEXT_PUBLIC_API_URL;

const DEFAULT_PLACEMENTS = ["home", "about", "portfolio", "services"];

export const DEFAULT_TRACK_RECORDS = [
  {
    key: "yearsOfExperience",
    label: "Years of experience",
    labelOverrides: { portfolio: "Years building digital solutions" },
    value: 5,
    suffix: "+",
    order: 1,
    isActive: true,
    countUp: true,
    duration: 2.2,
    placements: DEFAULT_PLACEMENTS,
  },
  {
    key: "projectsDelivered",
    label: "Projects delivered",
    labelOverrides: { portfolio: "Digital projects delivered" },
    value: 200,
    suffix: "+",
    order: 2,
    isActive: true,
    countUp: true,
    duration: 2.2,
    placements: DEFAULT_PLACEMENTS,
  },
  {
    key: "clientsWorldwide",
    label: "Clients worldwide",
    labelOverrides: {
      portfolio: "Clients served worldwide",
      services: "Happy clients",
    },
    value: 100,
    suffix: "+",
    order: 3,
    isActive: true,
    countUp: true,
    duration: 2.2,
    placements: DEFAULT_PLACEMENTS,
  },
  {
    key: "industriesServed",
    label: "Industries served",
    labelOverrides: {},
    value: 8,
    suffix: "+",
    order: 4,
    isActive: true,
    countUp: true,
    duration: 2.2,
    placements: ["home", "about", "portfolio"],
  },
  {
    key: "supportAvailable",
    label: "Support available",
    labelOverrides: {},
    value: 24,
    suffix: "/7",
    order: 5,
    isActive: true,
    countUp: true,
    duration: 2.2,
    placements: ["services"],
  },
];

export function normalizeTrackRecord(record) {
  return {
    _id: record._id || record.id,
    key: record.key || String(record.label || "record").toLowerCase(),
    label: record.label || "",
    labelOverrides:
      record.labelOverrides && typeof record.labelOverrides === "object"
        ? record.labelOverrides
        : {},
    value: Number(record.value ?? 0),
    suffix: record.suffix || "",
    order: Number(record.order ?? 0),
    isActive: record.isActive !== false,
    countUp: record.countUp !== false,
    duration: Number(record.duration || 2.2),
    placements: Array.isArray(record.placements)
      ? record.placements
      : DEFAULT_PLACEMENTS,
  };
}

export const defaultTrackRecords = () =>
  DEFAULT_TRACK_RECORDS.map(normalizeTrackRecord);

export function getDisplayValue(record) {
  return `${record.value}${record.suffix}`;
}

export function getLabel(record, placement) {
  return record.labelOverrides?.[placement] || record.label;
}

export function recordsFor(records, placement) {
  return records
    .filter(
      (record) =>
        record.isActive !== false &&
        (Array.isArray(record.placements)
          ? record.placements.includes(placement)
          : true),
    )
    .sort((a, b) => a.order - b.order);
}

export async function fetchTrackRecords() {
  try {
    const response = await fetch(`${API_URL}/api/track-records`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) return defaultTrackRecords();
    const data = await response.json();
    if (!Array.isArray(data.records) || data.records.length === 0) {
      return defaultTrackRecords();
    }
    return data.records.map(normalizeTrackRecord);
  } catch (error) {
    return defaultTrackRecords();
  }
}
