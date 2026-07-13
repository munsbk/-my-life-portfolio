"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type Achievement = {
  _id?: string;
  title: string;
  category: string;
  date: string;
  description: string;
  image?: string;
};

export default function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/achievements", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch achievements");
        }

        const data = await res.json();

        setAchievements(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setAchievements([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);


  const totalCount = achievements.length;

  const educationCount = achievements.filter((item) =>
    item.category?.toLowerCase().includes("education")
  ).length;

  const awardCount = achievements.filter((item) =>
    item.category?.toLowerCase().includes("award")
  ).length;

  const certificateCount = achievements.filter((item) => {
    const text = item.category?.toLowerCase() || "";
    return text.includes("certificate") || text.includes("certification");
  }).length;

  const personalCount = achievements.filter((item) =>
    item.category?.toLowerCase().includes("personal")
  ).length;


  const filteredAchievements =
    selectedCategory === "All"
      ? achievements
      : achievements.filter((item) =>
          item.category
            ?.toLowerCase()
            .includes(selectedCategory.toLowerCase())
        );


  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden rounded-b-[2rem]">

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />


        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />


        <div className="relative mx-auto flex min-h-[450px] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[540px] sm:px-8 sm:py-20 lg:px-12">


          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            Milestones
          </p>


          <h1 className="mt-5 text-[clamp(2.6rem,9vw,5.5rem)] font-black leading-tight">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              Achievements
            </span>
          </h1>


          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A collection of my academic, technical, research, and personal milestones.
          </p>


          <div className="mt-10 grid w-full max-w-6xl grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-5">


            <CounterCard
              label="Total"
              value={totalCount}
              color="text-cyan-700 dark:text-cyan-300"
              active={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
            />


            <CounterCard
              label="Education"
              value={educationCount}
              color="text-purple-700 dark:text-purple-300"
              active={selectedCategory === "Education"}
              onClick={() => setSelectedCategory("Education")}
            />


            <CounterCard
              label="Award"
              value={awardCount}
              color="text-yellow-600 dark:text-yellow-300"
              active={selectedCategory === "Award"}
              onClick={() => setSelectedCategory("Award")}
            />


            <CounterCard
              label="Certificate"
              value={certificateCount}
              color="text-green-700 dark:text-green-300"
              active={selectedCategory === "Certificate"}
              onClick={() => setSelectedCategory("Certificate")}
            />


            <CounterCard
              label="Personal"
              value={personalCount}
              color="text-pink-600 dark:text-pink-300"
              active={selectedCategory === "Personal"}
              onClick={() => setSelectedCategory("Personal")}
            />


          </div>

        </div>

      </section>
            {/* ================= CONTENT ================= */}

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">

        {loading ? (

          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300">
            Loading achievements...
          </p>


        ) : filteredAchievements.length === 0 ? (

          <p className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600 shadow-lg sm:rounded-[2rem] sm:p-7 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:text-gray-300">
            No achievements found.
          </p>


        ) : (

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">

            {filteredAchievements.map((item) => (

              <div
                key={item._id || item.title}
                className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-[2rem] dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)] dark:hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
              >


                {item.image && (

                  <div className="relative h-56 w-full overflow-hidden sm:h-64">

                    <Image
                      src={item.image}
                      alt={item.title || "Achievement image"}
                      fill
                      unoptimized
                      className="object-cover opacity-95 transition duration-700 group-hover:scale-110 dark:opacity-85"
                    />


                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/10 dark:from-[#1d2a3d] dark:to-black/20" />

                  </div>

                )}



                <div className="p-6 sm:p-7">


                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">


                    <div>


                      <p className="inline-block rounded-full border border-cyan-500/30 bg-cyan-100 px-4 py-2 text-xs font-bold text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-200">
                        {item.category || "Achievement"}
                      </p>



                      <h2 className="mt-5 text-2xl font-black text-slate-900 dark:text-white">
                        {item.title}
                      </h2>



                      <p className="mt-4 text-justify text-sm leading-8 text-slate-600 sm:text-base dark:text-gray-300">
                        {item.description}
                      </p>


                    </div>



                    <p className="w-fit shrink-0 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-bold text-purple-700 dark:border-white/20 dark:bg-white/10 dark:text-purple-200">
                      {item.date}
                    </p>


                  </div>


                </div>


              </div>


            ))}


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
  onClick,
  active,
}: {
  label: string;
  value: number;
  color: string;
  onClick: () => void;
  active: boolean;
}) {

  return (

    <button
      onClick={onClick}
      className={`cursor-pointer rounded-[1.5rem] border p-5 text-center shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-2xl active:scale-95 sm:rounded-[2rem]

      ${
        active
          ? "border-cyan-400 bg-cyan-100/80 dark:bg-white/20"
          : "border-slate-200 bg-white/80 dark:border-white/20 dark:bg-white/10"
      }`}
    >


      <p className={`text-3xl font-black sm:text-4xl ${color}`}>
        {value}
      </p>


      <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 dark:text-blue-100">
        {label}
      </p>


    </button>

  );
}