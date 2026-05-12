"use client";

import Link from "next/link";

export default function ContentPage() {
  const contentItems = [
    {
      title: "Projects",
      desc: "Add and manage projects shown on public site.",
      href: "/admin/content/projects",
    },
    {
      title: "Publications",
      desc: "Add and manage research papers and publications.",
      href: "/admin/content/publications",
    },
    {
      title: "Achievements",
      desc: "Add and manage awards, milestones, and recognitions.",
      href: "/admin/content/achievements",
    },
    {
      title: "Life Logs",
      desc: "Manage books, movies, courses, hobbies, and personal growth logs.",
      href: "/admin/content/life-logs",
    },
    {
      title: "Home Content",
      desc: "Edit homepage title, subtitle, and intro.",
      href: "/admin/content/home",
    },
    {
      title: "About Content",
      desc: "Edit life story and about page sections.",
      href: "/admin/content/about",
    },
    {
      title: "Resume",
      desc: "Upload, update, and manage the resume shown on your website.",
      href: "/admin/content/resume",
    },
  ];

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Public Content Manager
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Control what appears on your public website.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {contentItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
            >
              <h2 className="text-2xl font-black">{item.title}</h2>

              <p className="mt-4 text-sm leading-7 text-gray-300">
                {item.desc}
              </p>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300 opacity-0 transition group-hover:opacity-100">
                Manage →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}