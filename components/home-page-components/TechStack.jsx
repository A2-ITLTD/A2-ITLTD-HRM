import Link from "next/link";
import {
  SiAngular,
  SiAppium,
  SiCodeigniter,
  SiCucumber,
  SiCypress,
  SiDocker,
  SiFlutter,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiJest,
  SiKubernetes,
  SiLaravel,
  SiMake,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiAnthropic,
  SiPython,
  SiReact,
  SiSelenium,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
  SiZapier,
  SiYii,
} from "react-icons/si";

const categories = [
  {
    label: "Frontend & mobile",
    description: "Interfaces and apps for the devices your customers use.",
    technologies: [
      { name: "React", Icon: SiReact, color: "#61dafb" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#111827" },
      { name: "Vue.js", Icon: SiVuedotjs, color: "#42b883" },
      { name: "Angular", Icon: SiAngular, color: "#dd0031" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { name: "Flutter", Icon: SiFlutter, color: "#02569b" },
      { name: "React Native", Icon: SiReact, color: "#61dafb" },
    ],
  },
  {
    label: "Backend & data",
    description: "Reliable application logic, integrations, and data stores.",
    technologies: [
      { name: "Python", Icon: SiPython, color: "#3776ab" },
      { name: "PHP", Icon: SiPhp, color: "#777bb4" },
      { name: "Laravel", Icon: SiLaravel, color: "#ff2d20" },
      { name: "CodeIgniter", Icon: SiCodeigniter, color: "#ef4223" },
      { name: "Yii", Icon: SiYii, color: "#40b3d8" },
      { name: "MySQL", Icon: SiMysql, color: "#4479a1" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
    ],
  },
  {
    label: "Cloud & DevOps",
    description: "Platforms and delivery tools to run and evolve your products.",
    technologies: [
      { name: "AWS", monogram: "AWS", color: "#f59e0b" },
      { name: "Microsoft Azure", monogram: "Az", color: "#2563eb" },
      { name: "Google Cloud", Icon: SiGooglecloud, color: "#4285f4" },
      { name: "Docker", Icon: SiDocker, color: "#2496ed" },
      { name: "Kubernetes", Icon: SiKubernetes, color: "#326ce5" },
      { name: "Terraform", Icon: SiTerraform, color: "#7b42bc" },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088ff" },
      { name: "Power BI", monogram: "BI", color: "#d8a600" },
    ],
  },
  {
    label: "QA & test automation",
    description: "Testing tools that help keep releases dependable.",
    technologies: [
      { name: "Selenium", Icon: SiSelenium, color: "#43b02a" },
      { name: "Cypress", Icon: SiCypress, color: "#69d3a7" },
      { name: "Playwright", monogram: "Pw", color: "#2ead33" },
      { name: "Appium", Icon: SiAppium, color: "#ee376f" },
      { name: "Jest", Icon: SiJest, color: "#c21325" },
      { name: "Postman", Icon: SiPostman, color: "#ff6c37" },
      { name: "JMeter", monogram: "JM", color: "#d22128" },
      { name: "Cucumber", Icon: SiCucumber, color: "#23d96c" },
    ],
  },
  {
    label: "AI & automation",
    description: "AI assistants and workflow tools that help teams work smarter.",
    technologies: [
      { name: "n8n", Icon: SiN8N, color: "#ea4b71" },
      { name: "Zapier", Icon: SiZapier, color: "#ff4a00" },
      { name: "OpenAI", logoUrl: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai.svg", color: "#111827" },
      { name: "Claude", Icon: SiAnthropic, color: "#c4663a" },
      { name: "Google Gemini", Icon: SiGooglegemini, color: "#4285f4" },
      { name: "Lovable", logoUrl: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/lovable.svg", color: "#f43f5e" },
      { name: "Make", Icon: SiMake, color: "#6d4aff" },
    ],
  },
];

function Technology({ name, Icon, monogram, logoUrl, color }) {
  return (
    <div className="group/tech flex min-w-0 flex-col items-center text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition duration-200 group-hover/tech:-translate-y-1 group-hover/tech:border-blue-300 group-hover/tech:bg-blue-50 group-hover/tech:shadow-md sm:h-[3.25rem] sm:w-[3.25rem]">
        {Icon ? (
          <Icon aria-hidden="true" className="h-6 w-6" style={{ color }} />
        ) : logoUrl ? (
          <img aria-hidden="true" src={logoUrl} alt="" className="h-6 w-6 object-contain" />
        ) : (
          <span aria-hidden="true" className="text-sm font-bold tracking-tight" style={{ color }}>
            {monogram}
          </span>
        )}
      </div>
      <span className="mt-2 max-w-[76px] break-words px-1 text-[11px] leading-4 text-slate-600 transition-colors group-hover/tech:text-blue-700 sm:text-xs">
        {name}
      </span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="bg-slate-50 pb-14 pt-12 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Technology we work with
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            Your tech stack, covered.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            We work across the languages, frameworks, and platforms modern
            products are built on, fitting into the stack you already use.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {categories.map(({ label, description, technologies }, index) => {
            const placement = [
              "lg:col-start-1 lg:row-start-1",
              "lg:col-start-2 lg:row-start-1",
              "lg:col-start-3 lg:row-start-1",
              "lg:col-start-2 lg:row-start-2",
              "lg:col-start-1 lg:row-start-2",
            ][index];

            return (
              <article
                key={label}
                className={`group min-h-[280px] rounded-3xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-6 ${placement}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
                      {label}
                    </h3>
                  </div>
                  <span aria-hidden="true" className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-blue-100 transition group-hover:bg-cyan-500 group-hover:ring-cyan-100" />
                </div>
                <p className="mt-2 min-h-10 text-sm leading-5 text-slate-600">
                  {description}
                </p>
                <div className="mt-5 grid grid-cols-4 gap-x-3 gap-y-4 sm:gap-x-4">
                  {technologies.map((technology) => (
                    <Technology key={technology.name} {...technology} />
                  ))}
                </div>
              </article>
            );
          })}

           <aside className="relative isolate flex min-h-[320px] flex-col justify-start overflow-hidden rounded-3xl bg-[#0b1728] p-6 text-white sm:col-span-2 sm:min-h-[300px] sm:p-8 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-14 -z-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-[80px]" />
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-20" viewBox="0 0 420 500" fill="none" preserveAspectRatio="none">
              {[0, 1, 2, 3, 4].map((line) => (
                <path key={line} d={`M${230 + line * 20} 520 C${270 + line * 16} 330, ${330 + line * 10} 140, 450 ${30 + line * 45}`} stroke="white" strokeWidth="1" />
              ))}
            </svg>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:text-sm">
                Built around you
              </p>
              <h3 className="mt-3 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl lg:text-2xl xl:text-3xl">
                Keep your stack. Add the right expertise.
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300 sm:text-base sm:leading-7 lg:text-sm lg:leading-6">
                We fit into the tools and platforms you already use, and help
                you make the next step with confidence.
              </p>
            </div>
            <div className="relative mt-6">
              <Link
                href="/contact"
                className="group inline-flex min-h-11 w-fit items-center justify-center gap-3 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Tell us what you use
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
