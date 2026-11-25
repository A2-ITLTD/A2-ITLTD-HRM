import { SECTION_SCHEMAS, serviceContentKey } from "@/lib/serviceContent/registry";
import { fetchPublicServices } from "@/lib/api/services";
import ServiceContentEditor from "./ServiceContentEditor";

export async function generateStaticParams() {
  const keys = Object.keys(SECTION_SCHEMAS);

  try {
    const services = await fetchPublicServices();
    services.forEach((service) => {
      if (typeof service.path !== "string" || !service.path.startsWith("/services/")) return;
      const slug = service.path.replace(/^\/services\//, "").replace(/\/$/, "");
      if (slug) keys.push(serviceContentKey(slug));
    });
  } catch {
    // Registry keys still ship if the API is unavailable during the build.
  }

  return [...new Set(keys)].map((key) => ({ key }));
}

export default function Page() {
  return <ServiceContentEditor />;
}
