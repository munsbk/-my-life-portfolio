"use client";

import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type PublicationType = "Journal" | "Conference" | "Under Review" | "";

type Publication = {
  _id?: string;
  title: string;
  journal: string;
  year: string;
  description: string;
  link: string;
  type?: PublicationType;
};

const filters = ["All", "Journal", "Conference", "Under Review"] as const;

type FilterType = (typeof filters)[number];

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("All");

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

  const filteredPublications =
    activeFilter === "All"
      ? publications
      : publications.filter(
          (pub) => pub.type === activeFilter
        );

  const getCount = (filter: FilterType) => {
    if (filter === "All") return publications.length;

    return publications.filter(
      (pub) => pub.type === filter
    ).length;
  };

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

          <p className="mx-auto mt-6 max-w-3xl text-justify text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A collection of my research papers, journal
            articles, conference publications, and technical
            writing.
          </p>

          <div className="mt-10 grid w-full max-w-5xl grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-4">
            <CounterCard
              label="Total"
              value={getCount("All")}
              color="text-cyan-700 dark:text-cyan-300"
            />

            <CounterCard
              label="Journal"
              value={getCount("Journal")}
              color="text-purple-700 dark:text-purple-300"
            />

            <CounterCard
              label="Conference"
              value={getCount("Conference")}
              color="text-green-700 dark:text-green-300"
            />

            <CounterCard
              label="Under Review"
              value={getCount("Under Review")}
              color="text-yellow-600 dark:text-yellow-300"
            />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      

        {loading ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-justify text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300">
            Loading publications...
          </p>
        ) : filteredPublications.length === 0 ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-justify text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300">
            No{" "}
            {activeFilter === "All"
              ? "publications"
              : activeFilter}{" "}
            added yet.
          </p>
        ) : (
          <div className="space-y-6">
            {filteredPublications.map((pub) => (
              <article
                key={pub._id || pub.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-2xl sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)] dark:hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="w-full">
                    <div className="flex flex-wrap gap-3">
                      <p className="inline-block rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-xs font-bold text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-200">
                        {pub.year || "Publication"}
                      </p>

                      <p className="inline-block rounded-full border border-purple-500/30 bg-purple-100 px-4 py-2 text-xs font-bold text-purple-700 dark:border-purple-300/40 dark:bg-purple-300/10 dark:text-purple-200">
                        {pub.type || "Journal"}
                      </p>
                    </div>

                    <h2 className="mt-5 text-justify text-2xl font-black leading-snug text-slate-900 sm:text-3xl dark:text-white">
                      {pub.title}
                    </h2>

                    <p className="mt-3 text-justify text-sm font-bold text-purple-700 dark:text-purple-200">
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
                      className="w-fit shrink-0 cursor-pointer rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition hover:scale-105 hover:shadow-xl"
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
    <div className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 text-center shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-[2rem] dark:border-white/20 dark:bg-white/10">
      <p
        className={`text-3xl font-black sm:text-4xl ${color}`}
      >
        {value}
      </p>

      <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 dark:text-blue-100">
        {label}
      </p>
    </div>
  );
}