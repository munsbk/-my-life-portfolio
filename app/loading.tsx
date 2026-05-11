export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#050505]">
      <div className="relative flex flex-col items-center">
        {/* Glow */}
        <div className="absolute h-40 w-40 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-600/30" />

        {/* Spinner */}
        <div className="relative h-20 w-20 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600 dark:border-purple-900 dark:border-t-purple-400" />

        <h2 className="mt-8 text-2xl font-black text-slate-900 dark:text-white">
          Loading...
        </h2>

        <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
          Preparing experience
        </p>
      </div>
    </main>
  );
}