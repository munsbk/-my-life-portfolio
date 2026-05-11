"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import {
  FaArrowLeft,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

type Project = {
  _id?: string;
  title: string;
  slug?: string;
  description: string;
  status: string;
  tech: string;
  image?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string;
  githubUrl?: string;
  liveUrl?: string;
};

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/projects", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data: Project[] = await res.json();

        const found = data.find((item) => item.slug === slug);

        setProject(found || null);
      } catch (error) {
        console.error(error);
        setProject(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-20 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
        <div className="mx-auto max-w-4xl">
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600 shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-gray-300">
            Loading project...
          </p>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-20 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-purple-700 shadow-sm transition hover:-translate-y-1 dark:border-white/20 dark:bg-white/10 dark:text-purple-300"
          >
            <FaArrowLeft />
            Back to Projects
          </Link>

          <h1 className="mt-10 text-4xl font-black">
            Project not found
          </h1>
        </div>
      </main>
    );
  }

  const techList = (project.tech || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const featureList = (project.features || "")
    .split("\n")
    .map((f) => f.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-bold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-1 dark:border-white/20 dark:bg-white/10 dark:text-blue-100"
          >
            <FaArrowLeft />
            Back to Projects
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-block rounded-full border border-slate-200 bg-white/80 px-5 py-2 text-sm font-bold text-purple-700 shadow-sm backdrop-blur dark:border-white/20 dark:bg-white/20 dark:text-white">
                {project.status || "Project"}
              </p>

              <h1 className="mt-6 text-[clamp(2.4rem,8vw,5rem)] font-black leading-tight text-slate-900 dark:text-white">
                {project.title}
              </h1>

              <p className="mt-6 text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-sm font-bold text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative h-[260px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-2xl sm:h-[320px] sm:rounded-[2rem] dark:border-white/20 dark:bg-[#1d2a3d] dark:shadow-[0_0_60px_rgba(124,58,237,0.45)]">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title || "Project image"}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-slate-100 text-slate-400 dark:bg-[#1d2a3d] dark:text-gray-300">
                  No Image
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="space-y-8">
          <aside className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/20 dark:bg-[#1d2a3d] dark:shadow-[0_0_45px_rgba(124,58,237,0.25)]">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">
                  Resources
                </p>

                <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                  Project Links
                </h2>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 rounded-2xl bg-slate-900 px-8 py-4 font-bold text-white transition duration-300 hover:scale-[1.02] dark:bg-white dark:text-black"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-[1.02]"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            {!project.githubUrl && !project.liveUrl && (
              <p className="mt-5 rounded-2xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-black/20 dark:text-gray-300">
                No external links added yet.
              </p>
            )}
          </aside>

          <DetailBlock
            title="Project Overview"
            text={project.overview || project.description}
          />

          <DetailBlock
            title="Problem"
            text={
              project.problem ||
              "This project was built to solve a practical problem through a structured technical approach."
            }
          />

          <DetailBlock
            title="Solution"
            text={
              project.solution ||
              "The solution combines design, implementation, testing, and refinement to produce a useful working system."
            }
          />

          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-white/10 dark:bg-white/10 dark:shadow-xl dark:shadow-purple-900/20">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">
              Highlights
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
              Key Features
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {featureList.length > 0 ? (
                featureList.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-slate-200 bg-slate-100 p-5 text-sm leading-7 text-slate-700 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-black/20 dark:text-gray-300"
                  >
                    {feature}
                  </div>
                ))
              ) : (
                <>
                  <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5 text-sm leading-7 text-slate-700 dark:border-white/10 dark:bg-black/20 dark:text-gray-300">
                    Clean and responsive user interface
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5 text-sm leading-7 text-slate-700 dark:border-white/10 dark:bg-black/20 dark:text-gray-300">
                    Practical workflow with real-world use case
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5 text-sm leading-7 text-slate-700 dark:border-white/10 dark:bg-black/20 dark:text-gray-300">
                    Built with modern tools and technologies
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

function DetailBlock({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-white/10 dark:bg-white/10 dark:shadow-xl dark:shadow-purple-900/20">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">
        Details
      </p>

      <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
        {title}
      </h2>

      <p className="mt-6 whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base dark:text-gray-300">
        {text}
      </p>
    </div>
  );
}