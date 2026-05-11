"use client";

import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type ResumeData = {
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
};

export default function Resume() {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResume() {
      try {
        const res = await fetch("/api/resume", {
          cache: "no-store",
        });

        const data = await res.json();

        if (data?.fileUrl) {
          setResume(data);
        } else {
          setResume(null);
        }
      } catch (error) {
        console.error("Failed to fetch resume:", error);
        setResume(null);
      } finally {
        setLoading(false);
      }
    }

    fetchResume();
  }, []);

  const pdfPreviewUrl = resume
    ? `https://docs.google.com/gview?url=${encodeURIComponent(
        resume.fileUrl
      )}&embedded=true`
    : "";

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[420px] sm:px-8 sm:py-20 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            Professional Profile
          </p>

          <h1 className="mt-5 text-[clamp(2.6rem,9vw,5.5rem)] font-black leading-tight">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              Resume
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            My latest updated resume is available below for preview and download.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        {loading ? (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-lg sm:rounded-[2rem] dark:border-purple-500/30 dark:bg-[#1d2a3d]">
            <h2 className="text-2xl font-black">Loading Resume...</h2>
          </div>
        ) : !resume ? (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-lg sm:rounded-[2rem] dark:border-purple-500/30 dark:bg-[#1d2a3d]">
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
              No Resume Uploaded Yet
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
              Please upload a resume from the admin panel first.
            </p>
          </div>
        ) : (
          <>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d]">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
                    Latest File
                  </p>

                  <h2 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
                    {resume.fileName}
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-gray-300">
                    Last updated: {resume.uploadedAt}
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                    Format: PDF
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                  <a
                    href={resume.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-slate-200 bg-slate-100 px-7 py-4 text-center font-black text-slate-800 transition duration-300 hover:scale-[1.03] hover:bg-slate-200 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    Open Resume
                  </a>

                  <a
                    href={resume.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-4 text-center font-black text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:scale-[1.03]"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-lg sm:rounded-[2rem] dark:border-purple-500/30 dark:bg-[#1d2a3d]">
              <iframe
                src={pdfPreviewUrl}
                className="h-[650px] w-full rounded-[1rem] bg-white sm:h-[800px] sm:rounded-[1.5rem]"
                title="Resume PDF Preview"
              />
            </div>

            <p className="mt-4 text-center text-sm text-slate-500 dark:text-gray-400">
              If the preview does not load, use the “Open Resume” button above.
            </p>
          </>
        )}
      </section>

      <ContactSection />
    </main>
  );
}