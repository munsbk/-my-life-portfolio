"use client";

import ContactSection from "@/components/ContactSection";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaArrowRight, FaCheckCircle, FaMagic } from "react-icons/fa";

type Project = {
  _id?: string;
  title: string;
  slug?: string;
  description: string;
  status: string;
  tech: string;
  image?: string;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/projects", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await res.json();

        setProjects(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const totalCount = projects.length;

  const ongoingCount = projects.filter(
    (project) => project.status?.toLowerCase() === "ongoing"
  ).length;

  const plannedCount = projects.filter(
    (project) => project.status?.toLowerCase() === "planned"
  ).length;

  const completedCount = projects.filter(
    (project) => project.status?.toLowerCase() === "completed"
  ).length;

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[460px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[540px] sm:px-8 lg:px-12">
          <h1 className="text-[clamp(2.8rem,9vw,5.5rem)] font-black">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              My Projects
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A collection of systems, experiments, and ideas I built while
            exploring AI, full-stack development, computer vision, and modern
            technologies.
          </p>

          <div className="mt-10 grid w-full max-w-5xl grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-4">
            <CounterCard
              label="Total"
              value={totalCount}
              color="text-cyan-700 dark:text-cyan-300"
            />

            <CounterCard
              label="Ongoing"
              value={ongoingCount}
              color="text-yellow-600 dark:text-yellow-300"
            />

            <CounterCard
              label="Planned"
              value={plannedCount}
              color="text-purple-700 dark:text-purple-300"
            />

            <CounterCard
              label="Completed"
              value={completedCount}
              color="text-green-700 dark:text-green-300"
            />
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-lg dark:border-white/10 dark:bg-white/10">
            Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-lg dark:border-white/10 dark:bg-white/10">
            No projects added yet.
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => {
              const techList = (project.tech || "")
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <article
                  key={project._id || project.slug}
                  className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl dark:border-purple-500/20 dark:bg-[#1d2a3d] dark:shadow-[0_0_50px_rgba(124,58,237,0.25)]"
                >
                  <div className="relative h-[260px] overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title || "Project image"}
                        fill
                        unoptimized
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-slate-100 text-slate-400 dark:bg-black/20 dark:text-gray-400">
                        No Image
                      </div>
                    )}

                    <div className="absolute right-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-slate-900 shadow-lg dark:bg-black/50 dark:text-white">
                      {project.status || "Project"}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                      {project.title}
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-gray-300">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-xs font-bold text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-300/10 dark:text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 space-y-3">
                      <p className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-300">
                        <FaCheckCircle className="text-green-500" />
                        Real-world practical implementation
                      </p>

                      <p className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-300">
                        <FaCheckCircle className="text-green-500" />
                        Built using modern technologies
                      </p>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-8 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-base font-bold text-white transition duration-300 hover:scale-[1.02]"
                    >
                      <FaMagic />
                      Learn More
                      <FaArrowRight />
                    </Link>
                  </div>
                </article>
              );
            })}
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