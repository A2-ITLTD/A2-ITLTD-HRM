import { Eye, Gauge, Zap } from "lucide-react";

const disciplines = [
  { number: "01", title: "ACCURACY", detail: "Get it right.", Icon: Gauge },
  { number: "02", title: "SPEED", detail: "Then get it done.", Icon: Zap },
  { number: "03", title: "TRANSPARENCY", detail: "Always keep it clear.", Icon: Eye },
];

export default function BrandPromiseSection() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" aria-labelledby="brand-promise-heading">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] sm:text-sm">
            Two commitments, one system
          </p>
          <h2 id="brand-promise-heading" className="mx-auto mt-3 max-w-5xl text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#172033] sm:text-4xl lg:text-5xl">
            The Brand Promise &amp; Operating Discipline
          </h2>
        </header>

        <div className="overflow-hidden rounded-[2rem] border border-[#e2e8f0] bg-[#f5f7fa] lg:grid lg:min-h-[440px] lg:grid-cols-[0.78fr_1.22fr]">
          <div className="flex flex-col justify-center bg-[#172033] px-7 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14 lg:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] lg:-mr-12 lg:pr-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#60a5fa] sm:text-sm">
              Brand promise · external
            </p>
            <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
              Make every interaction count.
            </h3>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              We don’t settle for average. Every interaction is a chance to make
              things better for our clients—through thoughtful work, dependable
              delivery, and results they can feel good about.
            </p>
          </div>

          <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:pl-20 lg:pr-12">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#2563eb] sm:mb-8 sm:text-sm">
              Operating discipline · internal
            </p>
            <ol className="space-y-3 sm:space-y-4">
              {disciplines.map(({ number, title, detail, Icon }, index) => (
                <li key={number} className="flex min-h-[76px] items-stretch sm:min-h-[86px]">
                  <div
                    className="flex flex-1 items-center gap-3 bg-[#172033] px-4 py-3 text-white sm:gap-5 sm:px-6"
                    style={{ marginLeft: `${index * 6}%`, clipPath: "polygon(0 0,100% 0,95% 100%,0 100%)" }}
                  >
                    <span className="text-sm font-semibold tabular-nums text-[#60a5fa] sm:text-base">{number}</span>
                    <span>
                      <span className="block text-sm font-semibold sm:text-lg">{title}</span>
                      <span className="block text-xs text-slate-300 sm:text-sm">{detail}</span>
                    </span>
                  </div>
                  <div className="-ml-2 flex w-16 shrink-0 items-center justify-center bg-[#2563eb] text-white sm:w-20">
                    <Icon aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
