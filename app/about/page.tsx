"use client";

import { useEffect, useState } from "react";
import ContactSection from "@/components/ContactSection";

type Education = {
  degree: string;
  institution: string;
  passingYear: string;
  department: string;
  result: string;
};

type WorkExperience = {
  company: string;
  designation: string;
  responsibilities: string;
  timeFrame: string;
};

type AboutContent = {
  journey: string;
  education: Education[];
  researchInterests: string[];
  workExperience: WorkExperience[];
  careerGoal: string;
};

const emptyContent: AboutContent = {
  journey: "",
  education: [],
  researchInterests: [],
  workExperience: [],
  careerGoal: "",
};

export default function About() {
  const [content, setContent] = useState<AboutContent>(emptyContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const res = await fetch("/api/about-content", {
          cache: "no-store",
        });

        const data = await res.json();

        if (data) {
          setContent({
            journey: data.journey || "",
            education: Array.isArray(data.education) ? data.education : [],
            researchInterests: Array.isArray(data.researchInterests)
              ? data.researchInterests
              : [],
            workExperience: Array.isArray(data.workExperience)
              ? data.workExperience
              : [],
            careerGoal: data.careerGoal || "",
          });
        }
      } catch (error) {
        console.error("Failed to fetch about content:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutContent();
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:45px_45px] sm:bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 dark:from-blue-700/70 dark:via-purple-800/70 dark:to-[#12051f]" />

        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[420px] sm:px-8 sm:py-20 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-700 sm:text-xs sm:tracking-[0.3em] dark:text-cyan-300">
            My Journey
          </p>

          <h1 className="mt-5 text-[clamp(2.6rem,9vw,5.5rem)] font-black leading-tight">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-200 dark:to-purple-200">
              About Me
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-blue-100">
            A short overview of my academic journey, research interests, work
            experience, and professional goals.
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        {loading ? (
          <p className="text-center text-slate-600 dark:text-gray-300">
            Loading about content...
          </p>
        ) : (
          <div className="space-y-8">
            {/* Short Journey */}
            {content.journey && (
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Short History of My Journey
                </h2>

                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
                  {content.journey}
                </p>
              </div>
            )}

            {/* Education */}
            {content.education.length > 0 && (
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Education
                </h2>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse overflow-hidden rounded-xl text-left text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white">
                        <th className="px-4 py-4 font-bold">Degree</th>
                        <th className="px-4 py-4 font-bold">Institution</th>
                        <th className="px-4 py-4 font-bold">Year</th>
                        <th className="px-4 py-4 font-bold">Department</th>
                        <th className="px-4 py-4 font-bold">Result</th>
                      </tr>
                    </thead>

                    <tbody>
                      {content.education.map((item, index) => (
                        <tr
                          key={index}
                          className="border-t border-slate-200 dark:border-slate-700"
                        >
                          <td className="px-4 py-4 font-semibold text-slate-900 dark:text-white">
                            {item.degree}
                          </td>
                          <td className="px-4 py-4 text-slate-600 dark:text-gray-300">
                            {item.institution}
                          </td>
                          <td className="px-4 py-4 text-slate-600 dark:text-gray-300">
                            {item.passingYear}
                          </td>
                          <td className="px-4 py-4 text-slate-600 dark:text-gray-300">
                            {item.department}
                          </td>
                          <td className="px-4 py-4 text-slate-600 dark:text-gray-300">
                            {item.result}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Research Interests */}
            {content.researchInterests.length > 0 && (
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Research Interests
                </h2>

                <div className="mt-5 flex flex-wrap gap-3">
                  {content.researchInterests.map((interest, index) => (
                    <span
                      key={`${interest}-${index}`}
                      className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Work Experience */}
            {content.workExperience.length > 0 && (
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Work Experience
                </h2>

                <div className="mt-6 space-y-5">
                  {content.workExperience.map((work, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-black/20"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 dark:text-white">
                            {work.designation}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                            {work.company}
                          </p>
                        </div>

                        <p className="rounded-full bg-cyan-50 px-4 py-2 text-xs font-bold text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                          {work.timeFrame}
                        </p>
                      </div>

                      <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
                        {work.responsibilities}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Career Goal */}
            {content.careerGoal && (
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg sm:rounded-[2rem] sm:p-8 dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Career Goal
                </h2>

                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
                  {content.careerGoal}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      <ContactSection />
    </main>
  );
}