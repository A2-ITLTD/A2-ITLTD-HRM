import CareerJobDetail from "@/components/CareerJobDetail";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const FALLBACK_JOB_SLUGS = [
  "training-development-assistant",
  "business-development-analyst-night-shift",
];

export async function generateStaticParams() {
  try {
    const response = await fetch(`${API}/api/jobs`);
    const data = await response.json();
    const jobs = Array.isArray(data.jobs) ? data.jobs : [];
    if (jobs.length > 0) {
      return jobs.map((job) => ({ slug: job.slug })).filter((item) => item.slug);
    }
  } catch (error) {
    console.warn("Falling back to local job slugs for static params", error?.message);
  }
  return FALLBACK_JOB_SLUGS.map((slug) => ({ slug }));
}

export default async function CareerJobPage({ params }) {
  const { slug } = await params;
  return <CareerJobDetail slug={slug} />;
}
