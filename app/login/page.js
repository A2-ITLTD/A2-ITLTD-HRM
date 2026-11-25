"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15";

const MiniBars = ({ heights }) => (
  <div className="flex h-9 items-end gap-1">
    {heights.map((height, index) => (
      <span
        key={index}
        className="flex-1 rounded-sm bg-cyan-400/70"
        style={{ height: `${height}%` }}
      />
    ))}
  </div>
);

const MiniDonut = ({ value, label }) => (
  <div className="flex flex-col items-center gap-1">
    <div
      className="relative h-10 w-10 rounded-full"
      style={{
        background: `conic-gradient(#22d3ee ${value}%, rgba(148,163,184,0.18) 0)`,
      }}
    >
      <div className="absolute inset-[5px] rounded-full bg-[#0d1730]" />
    </div>
    <span className="text-[8px] text-white/45">{label}</span>
  </div>
);

export default function Page() {
  const router = useRouter();
  const { login } = useAuth();
  const { logo, siteName } = useSiteSettings();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setStatus("Checking your credentials...");

    const result = await login(email, password);
    if (result.success) {
      setStatus("Signed in — redirecting...");
      router.push("/dashboard");
      return;
    }

    setStatus("");
    setError(
      result.message === "Could not reach the server."
        ? "Server unreachable. Please make sure the backend is running."
        : "Invalid email or password for the Website Dashboard.",
    );
    setLoading(false);
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-[#0b1220] px-10 py-12 lg:flex lg:flex-col xl:px-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-24 h-96 w-96 rounded-full bg-indigo-600/25 blur-[120px]" />
          <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-blue-600/25 blur-[110px]" />
          <div className="absolute -bottom-28 -left-10 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-[110px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
          <svg
            className="absolute inset-0 h-full w-full opacity-40"
            viewBox="0 0 800 600"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
                <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path
              d="M-40 440 C 120 340, 240 520, 420 420 S 700 320, 860 400"
              fill="none"
              stroke="url(#waveGradient)"
              strokeWidth="2"
            />
            <path
              d="M-40 470 C 140 370, 260 550, 440 450 S 720 350, 880 430"
              fill="none"
              stroke="url(#waveGradient)"
              strokeWidth="1"
              opacity="0.6"
            />
          </svg>
        </div>

        <div className="relative z-10 shrink-0">
          <Image
            src={logo || "/logo/A2ITLogo.png"}
            alt={siteName ? `${siteName} logo` : "A2IT Ltd logo"}
            width={130}
            height={40}
            unoptimized
            className="h-10 w-auto brightness-0 invert"
          />
          <h1 className="mt-6 max-w-md text-4xl font-bold leading-tight tracking-tight text-white">
            Website Dashboard
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-white/60">
            Manage your entire website from one place. Publish blogs, update
            services and portfolio, add team members and shape every site
            setting — without touching a line of code.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-6 min-h-0 w-full flex-1 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_88%,transparent)] [perspective:1200px]"
        >
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[560px] -translate-x-1/2 -translate-y-1/2 scale-[0.72] xl:scale-[0.9]">
            <div className="absolute left-[230px] top-[10px] w-[290px] rounded-xl border border-white/10 bg-[#111d36]/95 p-4 shadow-2xl shadow-black/50 [transform:rotateX(12deg)_rotateY(-16deg)_rotateZ(4deg)]">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-white/45">
                  Analytics
                </span>
                <span className="flex gap-1">
                  <i className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white">
                Performance overview
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <MiniDonut value={78} label="78%" />
                <MiniDonut value={52} label="52%" />
                <MiniDonut value={90} label="90%" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-2">
                <div>
                  <p className="mb-1 text-[8px] text-white/40">This month</p>
                  <MiniBars heights={[40, 65, 50, 80, 60, 90]} />
                </div>
                <div>
                  <p className="mb-1 text-[8px] text-white/40">Last month</p>
                  <MiniBars heights={[55, 35, 70, 45, 85, 60]} />
                </div>
              </div>
            </div>

            <div className="absolute left-[10px] top-[100px] w-[250px] rounded-xl border border-white/20 bg-white p-3 shadow-2xl shadow-black/50 [transform:rotateX(8deg)_rotateY(14deg)_rotateZ(-6deg)]">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                <span className="ml-2 text-[8px] font-medium text-slate-400">
                  a2itltd.com
                </span>
              </div>
              <div className="mt-2 rounded-lg bg-[#0b1830] p-3">
                <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  A2IT Ltd
                </p>
                <p className="mt-1.5 text-sm font-bold leading-tight text-white">
                  Your website, connected.
                </p>
                <span className="mt-2 inline-block rounded bg-cyan-400 px-2 py-1 text-[7px] font-bold text-slate-900">
                  Explore
                </span>
                <div className="mt-3 flex gap-1">
                  <span className="h-6 flex-1 rounded bg-white/10" />
                  <span className="h-6 flex-1 rounded bg-white/10" />
                  <span className="h-6 flex-1 rounded bg-cyan-400/30" />
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded bg-slate-50 p-2">
                  <p className="text-[7px] font-bold tracking-wide text-slate-400">
                    FEATURES
                  </p>
                  <p className="mt-1 text-[7px] leading-[10px] text-slate-500">
                    Content &amp; services
                  </p>
                </div>
                <div className="rounded bg-slate-50 p-2">
                  <p className="text-[7px] font-bold tracking-wide text-slate-400">
                    FUTURES
                  </p>
                  <p className="mt-1 text-[7px] leading-[10px] text-slate-500">
                    Team &amp; settings
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute left-[150px] top-[210px] w-[310px] rounded-xl border border-white/10 bg-[#0f1a31]/95 p-4 shadow-2xl shadow-black/50 [transform:rotateX(10deg)_rotateY(-8deg)_rotateZ(2deg)]">
              <p className="text-[9px] font-semibold text-white/45">
                Traffic overview
              </p>
              <svg viewBox="0 0 300 80" className="mt-2 h-16 w-full">
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 70 L30 55 L60 62 L90 35 L120 45 L150 22 L180 38 L210 15 L240 28 L270 8 L300 18 L300 80 L0 80 Z"
                  fill="url(#areaGradient)"
                />
                <path
                  d="M0 70 L30 55 L60 62 L90 35 L120 45 L150 22 L180 38 L210 15 L240 28 L270 8 L300 18"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="absolute left-[380px] top-[220px] w-[180px] rounded-xl border border-white/10 bg-[#111d36]/95 p-3 shadow-2xl shadow-black/50 [transform:rotateX(10deg)_rotateY(-18deg)_rotateZ(-4deg)]">
              <p className="text-[9px] font-semibold text-white/45">Overview</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { label: "Visitors", value: "12.4k" },
                  { label: "Revenue", value: "$8.2k" },
                  { label: "Blogs", value: "24" },
                  { label: "Team", value: "08" },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-lg border border-white/5 bg-white/[0.04] p-2"
                  >
                    <p className="text-[7px] text-white/40">{tile.label}</p>
                    <p className="text-[11px] font-semibold text-white">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Image
              src={logo || "/logo/A2ITLogo.png"}
              alt={siteName ? `${siteName} logo` : "A2IT Ltd logo"}
              width={130}
              height={40}
              unoptimized
              className="h-9 w-auto"
            />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to your Website Dashboard.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass}
                placeholder="you@a2itltd.com"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`${inputClass} pr-12`}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div aria-live="polite" className="min-h-5 text-sm">
              {error ? (
                <p className="text-rose-600">{error}</p>
              ) : status ? (
                <p className="text-slate-500">{status}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2563eb] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            HRM employee?{" "}
            <Link
              href="/hrm/staff-login"
              className="font-medium text-[#2563eb] hover:underline"
            >
              Go to HRM login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
