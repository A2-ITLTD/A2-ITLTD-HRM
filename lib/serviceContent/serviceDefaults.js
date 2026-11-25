import { SERVICE_CONTENT_DEFAULTS } from "@/lib/serviceContent/registry";
import {
  getDisplayValue,
  getLabel,
  recordsFor,
} from "@/lib/api/trackRecords";

export const SHARED_CTA = {
  ctaTitle: "Ready to get started?",
  ctaDesc: "Tell us about your project and we’ll show you the right way forward.",
  ctaButton: "Talk to our team",
};

export function buildServiceContentDefaults(service = {}, trackRecords = []) {
  const title = service.title || "this service";
  const description = service.description || "";
  const features = Array.isArray(service.features) ? service.features : [];

  return {
    ...SERVICE_CONTENT_DEFAULTS,
    eyebrow: service.category || "What we do",
    heroTitle: service.title || "",
    heroDesc: description,
    overviewHeading: `About ${title}`,
    overviewBody: description,
    featuresHeading: "What you get",
    features: features.map((feature) => ({ title: feature, desc: "" })),
    processHeading: "How we work",
    steps: [
      {
        title: "Discover",
        desc: "We learn about your goals, audience, and constraints before proposing anything.",
      },
      {
        title: "Plan",
        desc: "We agree a clear scope, roadmap, and success measures with you.",
      },
      {
        title: "Build",
        desc: "We design and develop in short cycles with regular check-ins.",
      },
      {
        title: "Launch & improve",
        desc: "We ship, measure the results, and keep improving what matters.",
      },
    ],
    statsHeading: "Why A2IT",
    stats: recordsFor(trackRecords, "services").map((record) => ({
      value: getDisplayValue(record),
      label: getLabel(record, "services"),
    })),
    faqHeading: "Frequently asked questions",
    faqs: [
      { q: `What does ${title} include?`, a: description },
      {
        q: "How long does it take?",
        a: "Timelines depend on scope. We’ll agree a clear schedule after an initial conversation.",
      },
      {
        q: "Can you work with our existing team?",
        a: "Yes — we can support your team or take ownership end to end, whichever fits better.",
      },
    ],
    relatedHeading: "More services",
    ...SHARED_CTA,
  };
}
