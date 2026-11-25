import CareerJobDetail from "@/components/CareerJobDetail";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function generateStaticParams() {
  try {
    const response = await fetch(`${API}/api/jobs`);
    const data = await response.json();
    const jobs = Array.isArray(data.jobs) ? data.jobs : [];
    return jobs.map((job) => ({ slug: job.slug }));
  } catch {
    return [];
  }
}

export default async function CareerJobPage({ params }) {
  const { slug } = await params;
  return <CareerJobDetail slug={slug} />;
}
