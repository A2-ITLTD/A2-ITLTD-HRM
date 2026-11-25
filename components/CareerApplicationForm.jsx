"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Paperclip } from "lucide-react";
import Link from "next/link";
import { fetchJobs } from "@/lib/api/jobs";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://a2it-dashboard-backend.vercel.app";

export default function CareerApplicationForm() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") || "";
  const initialJobId = searchParams.get("jobId") || "";
  const [jobs, setJobs] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submittedFile, setSubmittedFile] = useState("");
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetchJobs().then((data) => setJobs(data));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFeedback("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch(`${API_BASE}/api/career-applications`, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "We couldn’t submit your application. Please try again.");
      }
      setSubmittedFile(selectedFile?.name || "your CV");
      setSuccess(true);
    } catch (error) {
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const inputClass = "mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  return (
    <main className="min-h-screen bg-[#f5f7fa]">
      <section className="relative isolate overflow-hidden bg-[#172033] px-5 pb-28 pt-16 text-white sm:px-8 sm:pb-36 sm:pt-20 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="mx-auto max-w-7xl">
          <Link href="/careers#current-roles-heading" className="group inline-flex items-center gap-2 text-sm font-medium text-blue-200 transition hover:text-white">
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to careers
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Join A2IT</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            Submit your application.
          </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Tell us a little about yourself and attach your CV. Your application will be stored securely for the A2IT team to review.
          </p>
        </div>
      </section>

      <div className="relative mx-auto -mt-20 max-w-7xl px-5 pb-16 sm:-mt-24 sm:px-8 sm:pb-20 lg:px-10">
        <form onSubmit={handleSubmit} className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-38px_rgba(23,32,51,0.4)] sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#172033]">Application details</h2>
              <p className="mt-2 text-sm text-slate-500">Fields marked * are required.</p>
            </div>
            <p className="text-sm text-slate-500">Your details and CV are stored securely for review.</p>
          </div>

          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#172033]">
              Full name <span className="text-blue-600">*</span>
              <input required name="name" autoComplete="name" placeholder="Your full name" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-[#172033]">
              Email address <span className="text-blue-600">*</span>
              <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-[#172033]">
              Phone number <span className="text-blue-600">*</span>
              <input required type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-[#172033]">
              Position <span className="text-blue-600">*</span>
              <select required name="position" defaultValue={initialRole} className={`${inputClass} appearance-none`}>
                <option value="" disabled>Select a position</option>
                {initialRole && !jobs.some((job) => job.title === initialRole) ? (
                  <option value={initialRole}>{initialRole}</option>
                ) : null}
                {jobs.map((job) => <option key={job._id || job.slug} value={job.title}>{job.title}</option>)}
              </select>
              <input type="hidden" name="jobId" value={initialJobId} />
              <input type="hidden" name="jobSlug" value={initialJobId} />
            </label>
            <label className="block text-sm font-medium text-[#172033]">
              Location <span className="font-normal text-slate-400">(optional)</span>
              <input name="location" autoComplete="address-level2" placeholder="City, country" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-[#172033]">
              LinkedIn or portfolio <span className="font-normal text-slate-400">(optional)</span>
              <input type="url" name="portfolio" placeholder="https://" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-[#172033] sm:col-span-2">
              Attach your CV <span className="text-blue-600">*</span>
              <span className="relative mt-2 flex min-h-14 items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-sm text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/40">
                <Paperclip aria-hidden="true" className="h-4 w-4 text-blue-600" />
                <span>
                  {selectedFile
                    ? `${selectedFile.name} · ${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`
                    : "Choose a PDF or Word document (max 5 MB)"}
                </span>
                <input required type="file" name="resume" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} className="absolute inset-0 cursor-pointer opacity-0" />
              </span>
            </label>
            <label className="block text-sm font-medium text-[#172033] sm:col-span-2">
              Short introduction <span className="text-blue-600">*</span>
              <textarea required name="message" rows={5} placeholder="Tell us briefly about your experience and interest in this role..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
            </label>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
            <input required type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#2563eb]" />
            <span>I agree that A2IT may contact me about this application.</span>
          </label>

          {feedback && <p role="alert" className="mt-4 text-sm text-red-600">{feedback}</p>}
          <button type="submit" disabled={sending} className="group mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-60">
            {sending ? "Submitting..." : "Submit application"}
            {!sending && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
          </button>
        </form>
      </div>

      {success ? (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#101827]/75 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
            <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-emerald-500" />
            <h2 className="mt-4 text-2xl font-semibold text-[#172033]">
              Application submitted
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              We received your application and this CV:
            </p>
            <p className="mt-4 break-all rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800">
              {submittedFile}
            </p>
            <Link
              href="/thank-you"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Continue
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </main>
  );
}
