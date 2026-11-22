import CaseStudiesIndex from "@/components/case-studies/CaseStudiesIndex";
import { getCaseStudies } from "@/lib/caseStudies";

export const metadata = {
  title: "Case Studies | A2IT Ltd | Projects, Results & Outcomes",
  description:
    "Explore A2IT Ltd case studies across web development, eCommerce, mobile apps, logistics, and digital platforms. See the challenges, solutions, and results behind our work.",
  alternates: {
    canonical: "https://a2itltd.com/case-studies/",
  },
  openGraph: {
    title: "Case Studies | A2IT Ltd",
    description:
      "Real projects, real outcomes. Browse A2IT Ltd case studies across web, commerce, mobile, and digital platforms.",
    url: "https://a2itltd.com/case-studies/",
    siteName: "A2IT Ltd",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | A2IT Ltd",
    description: "Real projects, real outcomes from the A2IT team.",
  },
};

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "A2IT Ltd Case Studies",
    description: "Case studies showcasing projects delivered by A2IT Ltd.",
    url: "https://a2itltd.com/case-studies/",
    numberOfItems: studies.length,
  };

  return (
    <>
      <CaseStudiesIndex studies={studies} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
