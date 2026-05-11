import { signIn, auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminLoginPage() {
  const session = await auth();

  // If already logged in → go to admin
  if (session) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-[#050505]">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_45px_rgba(124,58,237,0.25)]">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
          Secure Access
        </p>

        <h1 className="mt-4 text-center text-4xl font-black text-slate-900 dark:text-white">
          Admin Login
        </h1>

        <p className="mt-4 text-center text-sm leading-7 text-slate-600 dark:text-gray-300">
          Sign in with your authorized Google account to access the admin panel.
        </p>

        <form
          action={async () => {
            "use server";
            await signIn("google", {
              redirectTo: "/admin",
            });
          }}
          className="mt-8"
        >
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-lg font-black text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-600/50"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </main>
  );
}