import SolutionsHub from "@/components/solutions/SolutionsHub";
import { fetchSolutions } from "@/lib/api/solutions";
import { fetchSolutionGroups } from "@/lib/api/solutionGroups";
import { getCaseStudies } from "@/lib/caseStudies";
import { buildSolutionGroups } from "@/lib/solutions";

export const metadata = {
  title: "Solutions | A2IT Ltd | Digital, Commerce & Business Systems",
  description:
    "Explore A2IT Ltd solutions for digital platforms, commerce and marketplaces, and business systems with AI. See related work, case studies, and ways to work together.",
  alternates: {
    canonical: "https://a2itltd.com/solutions/",
  },
  openGraph: {
    title: "Solutions | A2IT Ltd",
    description:
      "Digital platforms, commerce and marketplaces, and business systems with AI — built around your goals.",
    url: "https://a2itltd.com/solutions/",
    siteName: "A2IT Ltd",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions | A2IT Ltd",
    description: "Explore solutions built around your business goals.",
  },
};

export default async function SolutionsPage() {
  const studies = await getCaseStudies();
  const [solutions, solutionGroups] = await Promise.all([
    fetchSolutions(),
    fetchSolutionGroups(),
  ]);
  const groups = buildSolutionGroups(solutions, solutionGroups);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "A2IT Ltd Solutions",
    description: "Digital platforms, commerce and marketplaces, and business systems with AI.",
    url: "https://a2itltd.com/solutions/",
    provider: {
      "@type": "Organization",
      name: "A2IT Ltd",
      url: "https://a2itltd.com",
    },
  };

  return (
    <>
      <SolutionsHub studies={studies.slice(0, 3)} initialGroups={groups} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
