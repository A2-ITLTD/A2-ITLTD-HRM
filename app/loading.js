export default function Loading() {
  return (
    <main
      className="route-skeleton min-h-screen bg-[#f5f7fa] text-[#172033]"
      aria-busy="true"
      aria-label="Loading page"
    >
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <div className="h-3 w-32 animate-pulse rounded bg-white/20" />
            <div className="mt-5 h-10 w-4/5 animate-pulse rounded-lg bg-white/15 sm:h-14" />
            <div className="mt-3 h-10 w-3/5 animate-pulse rounded-lg bg-white/10 sm:h-14" />
            <div className="mt-6 h-4 w-full max-w-xl animate-pulse rounded bg-white/10" />
            <div className="mt-2 h-4 w-2/3 max-w-lg animate-pulse rounded bg-white/10" />
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />
              <div className="h-12 w-36 animate-pulse rounded-xl bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="h-3 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="aspect-[16/10] animate-pulse bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
