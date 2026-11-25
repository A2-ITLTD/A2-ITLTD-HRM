"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function PackagesSection() {
  const [enabled, setEnabled] = useState(false);
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/api/site-settings`).then((response) =>
        response.ok ? response.json() : null,
      ),
      fetch(`${API}/api/promotional-packages`, { cache: "no-store" }).then(
        (response) => (response.ok ? response.json() : null),
      ),
    ])
      .then(([settings, data]) => {
        if (settings?.settings) {
          setEnabled(Boolean(settings.settings.showPackagesOnHomepage));
        }
        const list = data?.packages;
        if (Array.isArray(list)) {
          setPackages(list.filter((item) => item.isActive !== false).slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  if (!enabled || packages.length === 0) return null;

  return (
    <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Ways to work with us
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Pick a starting point
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Simple packages to get moving — or talk to us about something tailored.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <div
              key={item._id || item.id || item.name}
              className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm ${item.highlight ? "z-10 border-blue-500 shadow-lg ring-2 ring-blue-100 lg:scale-[1.03]" : "border-slate-200"}`}
            >
              {item.ribbon ? (
                <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 overflow-hidden rounded-tr-2xl">
                  <div
                    className={`absolute right-[-32px] top-[18px] w-[140px] rotate-45 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-white shadow-sm ${item.ribbon === "popular" ? "bg-blue-600" : "bg-emerald-600"}`}
                  >
                    {item.ribbon === "popular" ? "Most Popular" : "Best Value"}
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-lg font-semibold ${item.ribbon ? "pr-14" : ""}`}>
                  {item.name}
                </h3>
                {item.badge && !item.ribbon ? (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {item.badge}
                  </span>
                ) : null}
              </div>

              {(item.oldPrice || item.newPrice) && (
                <div className="mt-4 flex items-baseline gap-3">
                  {item.oldPrice && (
                    <span className="text-base text-slate-400 line-through">
                      {item.oldPrice}
                    </span>
                  )}
                  {item.newPrice && (
                    <span
                      className={`font-semibold tracking-tight text-blue-700 ${item.highlight ? "text-4xl" : "text-3xl"}`}
                    >
                      {item.newPrice}
                    </span>
                  )}
                </div>
              )}

              {item.description && (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              )}

              {Array.isArray(item.features) && item.features.length > 0 && (
                <ul className="mt-5 flex-1 space-y-2">
                  {item.features.slice(0, 6).map((feature, index) => (
                    <li
                      key={`${feature}-${index}`}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-blue-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Get started <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
