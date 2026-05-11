"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import ContactSection from "@/components/ContactSection";

type LifeLog = {
  _id?: string;
  type: "book" | "movie" | "course" | "other";
  title: string;
  subtitle: string;
  review: string;
  rating: number;
  imageUrl: string;
  completedDate: string;
};

const getYear = (date: string) => {
  if (!date) return "Unknown";

  const year = new Date(date).getFullYear();

  if (Number.isNaN(year)) return "Unknown";

  return String(year);
};

const groupByYear = (items: LifeLog[]) => {
  return items.reduce<Record<string, LifeLog[]>>((acc, item) => {
    const year = getYear(item.completedDate);

    acc[year] = acc[year] || [];
    acc[year].push(item);

    return acc;
  }, {});
};

const sortYears = (years: string[]) => {
  return years.sort((a, b) => {
    if (a === "Unknown") return 1;
    if (b === "Unknown") return -1;

    return Number(b) - Number(a);
  });
};

export default function LifeLogsPage() {
  const [logs, setLogs] = useState<LifeLog[]>([]);
  const [selectedLog, setSelectedLog] = useState<LifeLog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/life-logs", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch life logs");
        }

        const data = await res.json();

        setLogs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  const books = logs.filter((item) => item.type === "book");
  const movies = logs.filter((item) => item.type === "movie");
  const courses = logs.filter((item) => item.type === "course");
  const others = logs.filter((item) => item.type === "other");

  const allYears = useMemo(() => {
    return sortYears([...new Set(logs.map((log) => getYear(log.completedDate)))]);
  }, [logs]);

  const sections = [
    {
      title: "Books",
      subtitle: "Books I completed over the years",
      items: books,
    },
    {
      title: "Courses",
      subtitle: "Courses and learning programs I completed",
      items: courses,
    },
    {
      title: "Movies",
      subtitle: "Movies I watched and reflected on",
      items: movies,
    },
    {
      title: "Others",
      subtitle: "Personal growth, hobbies, and other life logs",
      items: others,
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[450px] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[540px] sm:px-8 sm:py-20 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            Lifetime Personal Archive
          </p>

          <h1 className="mt-5 text-[clamp(2.6rem,9vw,5.5rem)] font-black leading-tight">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              Life Logs
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A lifetime tracker of books, courses, movies, and personal growth
            moments with short reviews and yearly progress.
          </p>

          <div className="mt-10 grid w-full max-w-6xl grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-5">
            <CounterCard
              label="Total"
              value={logs.length}
              color="text-cyan-700 dark:text-cyan-300"
            />

            <CounterCard
              label="Books"
              value={books.length}
              color="text-purple-700 dark:text-purple-300"
            />

            <CounterCard
              label="Courses"
              value={courses.length}
              color="text-green-700 dark:text-green-300"
            />

            <CounterCard
              label="Movies"
              value={movies.length}
              color="text-yellow-600 dark:text-yellow-300"
            />

            <CounterCard
              label="Years"
              value={allYears.filter((year) => year !== "Unknown").length}
              color="text-pink-600 dark:text-pink-300"
            />
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        {loading ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300 dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            Loading life logs...
          </p>
        ) : logs.length === 0 ? (
          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300 dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            No life logs added yet.
          </p>
        ) : (
          <div className="space-y-12">
            {sections.map((section) => {
              const grouped = groupByYear(section.items);
              const years = sortYears(Object.keys(grouped));

              return (
                <div
                  key={section.title}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]"
                >
                  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
                        Collection
                      </p>

                      <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">
                        {section.title}
                      </h2>

                      <p className="mt-2 text-sm text-slate-600 dark:text-gray-300">
                        {section.subtitle}
                      </p>
                    </div>

                    <p className="w-fit rounded-full bg-cyan-50 px-5 py-2 text-sm font-bold text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                      Total: {section.items.length}
                    </p>
                  </div>

                  {section.items.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-gray-400">
                      No logs added yet.
                    </p>
                  ) : (
                    <div className="space-y-10">
                      {years.map((year) => (
                        <div key={year}>
                          <div className="mb-5 flex flex-wrap items-center gap-3">
                            <h3 className="text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
                              {year}
                            </h3>

                            <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-600 dark:border-white/20 dark:bg-white/10 dark:text-blue-100">
                              {grouped[year].length} completed
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-4">
                            {grouped[year].map((item) => (
                              <button
                                key={item._id || item.title}
                                type="button"
                                onClick={() => setSelectedLog(item)}
                                className="group w-full rounded-[1.3rem] border border-slate-200 bg-slate-50 p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl sm:w-[280px] dark:border-white/10 dark:bg-black/20 dark:hover:border-cyan-300"
                              >
                                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">
                                  {item.completedDate || "No date"}
                                </p>

                                <h4 className="mt-3 text-xl font-black leading-snug text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                                  {item.title}
                                </h4>

                                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-gray-400">
                                  {item.subtitle}
                                </p>

                                <p className="mt-4 text-lg text-yellow-500 dark:text-yellow-300">
                                  {"★".repeat(Number(item.rating) || 0)}
                                  {"☆".repeat(5 - (Number(item.rating) || 0))}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ================= POPUP ================= */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-white shadow-2xl dark:bg-[#111827]">
            <button
              type="button"
              onClick={() => setSelectedLog(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 px-4 py-2 text-sm font-bold text-white transition hover:bg-black"
            >
              Close
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative h-80 bg-slate-100 md:h-full dark:bg-white/5">
                {selectedLog.imageUrl ? (
                  <Image
                    src={selectedLog.imageUrl}
                    alt={selectedLog.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400 dark:text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
                  {selectedLog.type} • {selectedLog.completedDate || "No date"}
                </p>

                <h2 className="mt-4 text-3xl font-black text-slate-900 dark:text-white">
                  {selectedLog.title}
                </h2>

                <p className="mt-2 text-sm font-semibold text-purple-700 dark:text-purple-200">
                  {selectedLog.subtitle}
                </p>

                <div className="mt-5 flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className={
                        index < (Number(selectedLog.rating) || 0)
                          ? "text-2xl text-yellow-500 dark:text-yellow-300"
                          : "text-2xl text-slate-300 dark:text-gray-600"
                      }
                    >
                      ★
                    </span>
                  ))}

                  <span className="ml-2 text-sm text-slate-500 dark:text-gray-400">
                    {selectedLog.rating}/5
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-black text-slate-900 dark:text-white">
                  Short Review
                </h3>

                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
                  {selectedLog.review}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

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
      <p className={`text-3xl font-black sm:text-4xl ${color}`}>{value}</p>

      <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 dark:text-blue-100">
        {label}
      </p>
    </div>
  );
}