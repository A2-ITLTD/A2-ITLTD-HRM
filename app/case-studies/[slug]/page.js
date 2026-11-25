import CaseStudyDetail from "@/components/case-studies/CaseStudyDetail";
import { getCaseStudies } from "@/lib/caseStudies";

const SITE_URL = "https://a2itltd.com";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

const titleFromSlug = (slug) =>
  String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const title = titleFromSlug(slug);
  const url = `${SITE_URL}/case-studies/${slug}`;

  return {
    title: `${title} — Case Study | A2IT Ltd`,
    description: `Read how A2IT Ltd delivered ${title}. Explore the challenge, our solution, and the results.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — Case Study | A2IT Ltd`,
      description: `Real project, real outcome. See the story behind ${title}.`,
      url,
      siteName: "A2IT Ltd",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Case Study | A2IT Ltd`,
      description: `Real project, real outcome. See the story behind ${title}.`,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  return <CaseStudyDetail slug={slug} />;
}
