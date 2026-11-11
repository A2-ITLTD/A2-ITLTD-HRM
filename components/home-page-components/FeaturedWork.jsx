import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "AppleBD",
    category: "Premium eCommerce",
    image: "/AppleBD Premium E-Commerce Showcase.png",
    imageAlt: "AppleBD premium eCommerce showcase",
    detail: "A polished online shopping experience for Apple products and accessories.",
    highlights: [
      ["Built for", "Everyday tech shoppers"],
      ["Product focus", "Apple devices & accessories"],
      ["Experience", "Browse and discover"],
      ["Platform", "Online storefront"],
    ],
  },
  {
    number: "02",
    title: "Asian Clothify",
    category: "Wholesale fashion",
    image: "/Asian Clothify Wholesale Showcase.png",
    imageAlt: "Asian Clothify wholesale showcase",
    detail: "A wholesale platform connecting customers with clothing and apparel products.",
  },
  {
    number: "03",
    title: "Pickob",
    category: "eCommerce",
    image: "/Pickob E-Commerce Showcase.png",
    imageAlt: "Pickob eCommerce showcase",
    detail: "A modern eCommerce storefront designed for a smooth browsing experience.",
  },
  {
    number: "04",
    title: "Best Buyers",
    category: "Online shopping",
    image: "/Best Buyers View Portfolio Showcase.png",
    imageAlt: "Best Buyers portfolio showcase",
    detail: "A customer-friendly shopping experience built to make discovering products easy.",
  },
  {
    number: "05",
    title: "Samudera Cargo",
    category: "Cargo & logistics",
    image: "/Samudera Cargo Logistics Showcase.png",
    imageAlt: "Samudera Cargo logistics showcase",
    detail: "A clear digital presence for cargo, shipping, and logistics services.",
  },
];

export default function FeaturedWork() {
  return (
    <section className="bg-white pb-14 pt-16 sm:pb-16 sm:pt-24" aria-labelledby="featured-work-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              A selection of our work
            </p>
            <h2 id="featured-work-title" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
              Work we’re proud of<span className="text-blue-600">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              From thoughtful websites to scalable digital products, explore a few ways we help businesses move forward.
            </p>
        </div>

        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
          {projects.map((project, index) => {
            const featured = index === 0;

            return (
              <Link
                key={project.number}
                href="/portfolio"
                className={`group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg ${featured ? "sm:col-span-2 sm:flex" : "flex flex-col"}`}
              >
                <div className={`relative shrink-0 overflow-hidden bg-slate-100 ${featured ? "h-56 sm:h-auto sm:min-h-[290px] sm:w-1/2" : "h-52 sm:h-56"}`}>
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className={`flex min-w-0 flex-1 flex-col p-5 sm:p-6 ${featured ? "sm:justify-center sm:px-7 lg:px-9" : ""}`}>
                  <p className="text-xs font-medium text-slate-500">{project.category}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-slate-950 sm:text-xl">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{project.detail}</p>
                  {project.highlights && (
                    <div className="mt-5 grid grid-cols-2 border-y border-slate-200">
                      {project.highlights.map(([label, value]) => (
                        <div key={label} className="min-w-0 py-3 pr-3 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-slate-200 [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-slate-200 [&:nth-child(even)]:pl-3">
                          <p className="text-sm font-semibold text-slate-950">{label}</p>
                          <p className="mt-1 text-xs leading-5 text-slate-600">{value}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                    View case study <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-9 text-center sm:mt-11">
          <Link href="/portfolio" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
            Explore our portfolio <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
