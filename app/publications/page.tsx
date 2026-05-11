"use client";

import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type Publication = {
  _id?: string;
  title: string;
  journal: string;
  year: string;
  description: string;
  link: string;
};

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/publications", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch publications");
        }

        const data = await res.json();

        setPublications(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setPublications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPublications();
  }, []);

  const totalCount = publications.length;

  const journalCount = publications.filter((pub) =>
    pub.journal?.toLowerCase().includes("journal")
  ).length;

  const conferenceCount = publications.filter((pub) => {
    const text = pub.journal?.toLowerCase() || "";

    return (
      text.includes("conference") ||
      text.includes("conf.") ||
      text.includes("proceedings")
    );
  }).length;

  const underReviewCount = publications.filter((pub) => {
    const text = `${pub.journal || ""} ${pub.description || ""}`.toLowerCase();

    return (
      text.includes("under review") ||
      text.includes("review") ||
      text.includes("submitted")
    );
  }).length;

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[430px] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[520px] sm:px-8 sm:py-20 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            Research & Writing
          </p>

          <h1 className="mt-5 text-[clamp(2.6rem,9vw,5.5rem)] font-black leading-tight">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              Publications
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A collection of my research papers, journal articles, conference
            publications, and technical writing.
          </p>

          <div className="mt-10 grid w-full max-w-5xl grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-4">
            <CounterCard
              label="Total"
              value={totalCount}
              color="text-cyan-700 dark:text-cyan-300"
            />

            <CounterCard
              label="Journal"
              value={journalCount}
              color="text-purple-700 dark:text-purple-300"
            />

            <CounterCard
              label="Conference"
              value={conferenceCount}
              color="text-green-700 dark:text-green-300"
            />

            <CounterCard
              label="Under Review"
              value={underReviewCount}
              color="text-yellow-600 dark:text-yellow-300"
            />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        {loading ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300 dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            Loading publications...
          </p>
        ) : publications.length === 0 ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300 dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            No publications added yet.
          </p>
        ) : (
          <div className="space-y-6">
            {publications.map((pub) => (
              <article
                key={pub._id || pub.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)] dark:hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="inline-block rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-xs font-bold text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-200">
                      {pub.year || "Publication"}
                    </p>

                    <h2 className="mt-5 text-2xl font-black leading-snug text-slate-900 sm:text-3xl dark:text-white">
                      {pub.title}
                    </h2>

                    <p className="mt-3 text-sm font-bold text-purple-700 dark:text-purple-200">
                      {pub.journal}
                    </p>

                    <p className="mt-4 text-justify text-sm leading-8 text-slate-600 sm:text-base dark:text-gray-300">
                      {pub.description}
                    </p>
                  </div>

                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit shrink-0 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition hover:scale-105"
                    >
                      View Paper →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <ContactSection />
    </main>
  );
}

function CounterCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 text-center shadow-lg backdrop-blur sm:rounded-[2rem] dark:border-white/20 dark:bg-white/10">
      <p className={`text-3xl font-black sm:text-4xl ${color}`}>
        {value}
      </p>

      <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 dark:text-blue-100">
        {label}
      </p>
    </div>
  );
}