import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 text-slate-900 dark:bg-[#050505] dark:text-white">
      <div className="relative text-center">
        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/30" />

        <div className="relative">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
            Error 404
          </p>

          <h1 className="mt-6 text-[clamp(5rem,18vw,12rem)] font-black leading-none">
            <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              404
            </span>
          </h1>

          <h2 className="mt-6 text-3xl font-black sm:text-5xl">
            Page Not Found
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-gray-300">
            The page you are looking for does not exist or may have been moved.
          </p>

          <Link
            href="/"
            className="mt-10 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 text-lg font-black text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-purple-600/50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}