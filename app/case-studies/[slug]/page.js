import CaseStudyDetail from "@/components/case-studies/CaseStudyDetail";
import { findCaseStudy, getCaseStudies } from "@/lib/caseStudies";

const SITE_URL = "https://a2itltd.com";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const studies = await getCaseStudies();
  const study = findCaseStudy(studies, slug);

  if (!study) {
    return { title: "Case Study | A2IT Ltd" };
  }

  const url = `${SITE_URL}/case-studies/${study.slug}`;
  const description =
    study.description ||
    `Read how A2IT Ltd delivered ${study.title}. Explore the challenge, our solution, and the results.`;

  return {
    title: `${study.title} — Case Study | A2IT Ltd`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${study.title} — Case Study | A2IT Ltd`,
      description,
      url,
      siteName: "A2IT Ltd",
      images: study.image ? [{ url: study.image, alt: study.title }] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — Case Study | A2IT Ltd`,
      description,
      images: study.image ? [study.image] : [],
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const studies = await getCaseStudies();
  const study = findCaseStudy(studies, slug);
  const related = studies.filter((item) => item.slug !== slug).slice(0, 3);

  const structuredData = study
    ? {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: study.title,
        description: study.description,
        url: `${SITE_URL}/case-studies/${study.slug}`,
        image: study.image || undefined,
        author: {
          "@type": "Organization",
          name: "A2IT Ltd",
          url: SITE_URL,
        },
        keywords: [...study.categories, ...study.technologies].join(", "),
      }
    : null;

  return (
    <>
      <CaseStudyDetail study={study} related={related} />
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
    </>
  );
}
