import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session) {
    redirect("/admin-login");
  }

  const cookieStore = await cookies();
  const verified = cookieStore.get("admin_verified");

  if (!verified) {
    redirect("/admin-verify");
  }

  const items = [
    {
      title: "Tasks",
      desc: "Manage your daily tasks and to-do list.",
      href: "/admin/tasks",
    },
    {
      title: "Routine",
      desc: "Track your daily routine and schedule.",
      href: "/admin/routine",
    },
    {
      title: "Habits",
      desc: "Track your habits and consistency.",
      href: "/admin/habits",
    },
    {
      title: "Finance",
      desc: "Track your income, expenses, savings, and monthly budget.",
      href: "/admin/finance",
    },
    {
      title: "Journal",
      desc: "Write and manage your personal diary.",
      href: "/admin/journal",
    },
    {
      title: "Public Content",
      desc: "Edit what appears on your public site.",
      href: "/admin/content",
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
            Control Panel
          </p>

          <h1 className="mt-5 text-[clamp(3rem,7vw,5.5rem)] font-black">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              Admin Dashboard
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg dark:text-blue-100">
            Manage your routines, tasks, habits, finance, and personal content
            from one place.
          </p>

          <form
            action={async () => {
              "use server";

              const cookieStore = await cookies();

              cookieStore.delete("admin_verified");

              await signOut({
                redirectTo: "/admin-login",
              });
            }}
            className="mt-8"
          >
            <button
              type="submit"
              className="rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-1 dark:border-white/20 dark:bg-white/10 dark:text-white"
            >
              Logout
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)] dark:hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
            >
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {item.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-gray-300">
                {item.desc}
              </p>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-700 opacity-0 transition group-hover:opacity-100 dark:text-cyan-300">
                Open →
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}