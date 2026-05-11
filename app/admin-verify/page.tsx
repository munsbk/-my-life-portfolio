"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminVerifyPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/admin-verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Wrong password");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-[#050505]">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl dark:border-purple-500/30 dark:bg-[#1d2a3d]">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
          Second Verification
        </p>

        <h1 className="mt-4 text-center text-4xl font-black text-slate-900 dark:text-white">
          Admin Password
        </h1>

        <p className="mt-4 text-center text-sm leading-7 text-slate-600 dark:text-gray-300">
          Enter your admin password to continue.
        </p>

        <form onSubmit={handleVerify} className="mt-8 space-y-5">
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none focus:border-purple-500 dark:border-white/10 dark:bg-black/20 dark:text-white"
          />

          {error && (
            <p className="text-center text-sm font-semibold text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:scale-[1.02]"
          >
            Verify Password
          </button>
        </form>
      </div>
    </main>
  );
}