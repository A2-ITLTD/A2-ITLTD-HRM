import { notFound } from "next/navigation";
import ServiceDetail from "@/components/services/ServiceDetail";
import { fetchPublicServices, fetchServiceByPath } from "@/lib/api/services";
import {
  FALLBACK_SERVICES,
  cleanDescription,
  decorateService,
} from "@/lib/servicesFallback";

const SITE_URL = "https://a2itltd.com";

// Required for `output: "export"` — enumerate dashboard-created service paths
// at build time. Hand-designed routes like /services/amazon take precedence.
export async function generateStaticParams() {
  const toParams = (services) =>
    services
      .filter((service) => typeof service.path === "string" && service.path.startsWith("/services/"))
      .map((service) => ({ slug: service.path.replace(/^\/services\//, "").replace(/\/$/, "") }))
      .filter((item) => item.slug);

  const services = await fetchPublicServices();
  const params = toParams(services);
  if (params.length > 0) return params;

  const fallbackParams = toParams(FALLBACK_SERVICES);
  return fallbackParams.length > 0 ? fallbackParams : [{ slug: "design-development" }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await fetchServiceByPath(`/services/${slug}`);

  if (!service) return { title: "Service | A2IT Ltd" };

  const description = cleanDescription(service.description);
  const url = `${SITE_URL}/services/${slug}/`;
  return {
    title: `${service.title} | A2IT Ltd`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | A2IT Ltd`,
      description,
      url,
      siteName: "A2IT Ltd",
      type: "website",
      ...(service.image ? { images: [{ url: service.image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | A2IT Ltd`,
      description,
    },
  };
}

export default async function DynamicServicePage({ params }) {
  const { slug } = await params;
  const service = await fetchServiceByPath(`/services/${slug}`);

  if (!service) notFound();

  const services = await fetchPublicServices();
  const related = services
    .filter((item) => item.path !== service.path && typeof item.path === "string" && item.path.startsWith("/services/"))
    .slice(0, 3)
    .map((item, index) => decorateService(item, index));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: cleanDescription(service.description),
    url: `${SITE_URL}/services/${slug}/`,
    serviceType: service.category || "IT Services",
    provider: { "@type": "Organization", name: "A2IT Ltd", url: SITE_URL },
    ...(service.image ? { image: service.image } : {}),
  };

  return (
    <>
      <ServiceDetail key={slug} service={decorateService(service)} slug={slug} related={related} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
