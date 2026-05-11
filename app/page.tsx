"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type HomeContent = {
  title: string;
  subtitle: string;
  description: string;
  image?: string;
};

const defaultContent: HomeContent = {
  title: "Hi, I'm Mohammad Kawsar",
  subtitle: "AI • Computer Vision • Embedded Systems",
  description:
    "I design and build intelligent systems using deep learning and embedded technologies. From handwritten circuit interpretation pipelines to real-time hardware systems, I focus on solving real-world problems through technology.",
  image: "/profile.jpg",
};

export default function Home() {
  const [content, setContent] = useState<HomeContent>(defaultContent);

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
        const res = await fetch("/api/home-content", {
          cache: "no-store",
        });

        if (!res.ok) return;

        const data = await res.json();

        if (data) {
          setContent({
            title: data.title || defaultContent.title,
            subtitle: data.subtitle || defaultContent.subtitle,
            description: data.description || defaultContent.description,
            image: data.image || defaultContent.image,
          });
        }
      } catch (error) {
        console.error(error);
        setContent(defaultContent);
      }
    };

    fetchHomeContent();
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 sm:py-20 lg:min-h-[650px] lg:grid-cols-2 lg:gap-12 lg:px-12">
          <div className="text-center lg:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
              {content.subtitle}
            </p>

            <h1 className="mt-5 text-[clamp(2.4rem,12vw,5.8rem)] font-black leading-tight sm:mt-6">
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
                {content.title}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-justify text-sm leading-7 text-slate-700 sm:mt-7 sm:text-lg sm:leading-8 lg:mx-0 dark:text-blue-100">
              {content.description}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 lg:justify-start">
              {["AI", "Computer Vision", "Embedded Systems"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-xs font-bold text-cyan-700 sm:px-5 sm:text-sm dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute h-[clamp(220px,55vw,460px)] w-[clamp(220px,55vw,460px)] rounded-full bg-purple-500/30 blur-3xl dark:bg-purple-600 dark:opacity-40" />

            <div className="relative aspect-square w-[min(72vw,430px)] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_0_45px_rgba(124,58,237,0.15)] sm:rounded-[2rem] dark:border-white/20 dark:bg-[#1d2a3d] dark:shadow-[0_0_65px_rgba(124,58,237,0.45)]">
              <Image
                src={content.image || "/profile.jpg"}
                alt="Profile photo"
                fill
                unoptimized
                sizes="(max-width: 768px) 72vw, 430px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            Explore
          </p>

          <h2 className="mt-4 text-3xl font-black sm:text-5xl">
            Featured Sections
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
            A quick view of the most important parts of my personal website.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
          {[
            {
              title: "Projects",
              desc: "My technical, academic, and personal projects.",
              link: "/projects",
            },
            {
              title: "Publications",
              desc: "My research papers, academic work, and published contributions.",
              link: "/publications",
            },
            {
              title: "Achievements",
              desc: "Awards, milestones, certificates, and important recognitions.",
              link: "/achievements",
            },
            {
              title: "Resume",
              desc: "My latest updated resume as PDF.",
              link: "/resume",
            },
            {
              title: "Life Story",
              desc: "My journey, learning, growth, and goals.",
              link: "/about",
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="group flex min-h-[235px] flex-col items-center justify-center rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)] dark:hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
            >
              <h3 className="text-xl font-black sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 max-w-[240px] text-sm leading-7 text-slate-600 dark:text-gray-300">
                {item.desc}
              </p>
            </a>
          ))}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}