"use client";

import { useEffect, useState } from "react";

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

const defaultContent: AboutContent = {
  journey:
    "I am an Electronics and Telecommunication Engineering graduate with hands-on experience in artificial intelligence, computer vision, and embedded systems.",
  education: [
    {
      degree: "B.Sc Engineering",
      institution: "RUET",
      passingYear: "2025",
      department: "Electronics & Telecommunication Engineering",
      result: "CGPA 3.28 out of 4",
    },
    {
      degree: "HSC",
      institution: "Cumilla Board",
      passingYear: "2019",
      department: "Science",
      result: "GPA 5.00 out of 5",
    },
    {
      degree: "SSC",
      institution: "Cumilla Board",
      passingYear: "2017",
      department: "Science",
      result: "GPA 4.23 out of 5",
    },
  ],
  researchInterests: [
    "Artificial Intelligence",
    "Computer Vision",
    "Embedded Systems",
    "Signal Processing",
    "Machine Learning",
  ],
  workExperience: [
    {
      company: "Outlier.ai",
      designation: "Independent, AI Data & RLHF Contributor (Remote)",
      responsibilities:
        "Contributed to large-scale AI improvement through human-in-the-loop evaluation and RLHF workflows. Ranked, corrected, and annotated model outputs to improve response quality, alignment, and safety.",
      timeFrame: "Oct 2024 – Present",
    },
  ],
  careerGoal:
    "My career goal is to build intelligent, practical, and impactful engineering solutions by combining AI, embedded systems, and real-world problem solving.",
};

export default function AboutAdminPage() {
  const [content, setContent] = useState<AboutContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/about-content");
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
        console.error(error);
        setError("Failed to load about content.");
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const updateEducation = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const updated = [...content.education];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setContent({ ...content, education: updated });
    setSaved(false);
  };

  const addEducation = () => {
    setContent({
      ...content,
      education: [
        {
          degree: "",
          institution: "",
          passingYear: "",
          department: "",
          result: "",
        },
        ...content.education,
      ],
    });
    setSaved(false);
  };

  const removeEducation = (index: number) => {
    setContent({
      ...content,
      education: content.education.filter((_, i) => i !== index),
    });
    setSaved(false);
  };

  const updateInterest = (index: number, value: string) => {
    const updated = [...content.researchInterests];
    updated[index] = value;

    setContent({ ...content, researchInterests: updated });
    setSaved(false);
  };

  const addInterest = () => {
    setContent({
      ...content,
      researchInterests: ["", ...content.researchInterests],
    });
    setSaved(false);
  };

  const removeInterest = (index: number) => {
    setContent({
      ...content,
      researchInterests: content.researchInterests.filter(
        (_, i) => i !== index
      ),
    });
    setSaved(false);
  };

  const updateWorkExperience = (
    index: number,
    field: keyof WorkExperience,
    value: string
  ) => {
    const updated = [...content.workExperience];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setContent({ ...content, workExperience: updated });
    setSaved(false);
  };

  const addWorkExperience = () => {
    setContent({
      ...content,
      workExperience: [
        {
          company: "",
          designation: "",
          responsibilities: "",
          timeFrame: "",
        },
        ...content.workExperience,
      ],
    });
    setSaved(false);
  };

  const removeWorkExperience = (index: number) => {
    setContent({
      ...content,
      workExperience: content.workExperience.filter((_, i) => i !== index),
    });
    setSaved(false);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");

      const res = await fetch("/api/about-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(content),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      setSaved(true);
    } catch (error) {
      console.error(error);
      setError("Failed to save about content.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setContent(defaultContent);
    setSaved(false);
    setError("");
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#050505] px-4 py-10 text-white">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-10 text-white sm:px-8 lg:px-12">
      <section className="mx-auto max-w-5xl">
        <div className="mb-10 rounded-[2rem] border border-purple-500/30 bg-[#111827] p-8 shadow-[0_0_40px_rgba(124,58,237,0.25)]">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
            Admin Panel
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Edit About Page
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            Add your journey, education, research interests, work experience,
            and career goal. This content will be saved in MongoDB.
          </p>
        </div>

        <div className="space-y-8">
          {/* Journey */}
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 shadow-[0_0_35px_rgba(124,58,237,0.2)]">
            <label className="block text-sm font-bold text-cyan-300">
              Short History of My Journey
            </label>

            <textarea
              value={content.journey}
              onChange={(e) => {
                setContent({ ...content, journey: e.target.value });
                setSaved(false);
              }}
              rows={6}
              className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
            />
          </div>

          {/* Education */}
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 shadow-[0_0_35px_rgba(124,58,237,0.2)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-black text-white">Education</h2>

              <button
                type="button"
                onClick={addEducation}
                className="rounded-full border border-cyan-300 px-5 py-2 text-sm font-bold text-cyan-300 transition hover:bg-cyan-300 hover:text-black"
              >
                Add
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {content.education.map((edu, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) =>
                        updateEducation(index, "degree", e.target.value)
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={(e) =>
                        updateEducation(index, "institution", e.target.value)
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Passing Year"
                      value={edu.passingYear}
                      onChange={(e) =>
                        updateEducation(index, "passingYear", e.target.value)
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Department / Faculty"
                      value={edu.department}
                      onChange={(e) =>
                        updateEducation(index, "department", e.target.value)
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Result"
                      value={edu.result}
                      onChange={(e) =>
                        updateEducation(index, "result", e.target.value)
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300 sm:col-span-2"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="mt-4 rounded-full border border-red-400/40 px-5 py-2 text-sm font-bold text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Research Interests */}
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 shadow-[0_0_35px_rgba(124,58,237,0.2)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-black text-white">
                Research Interests
              </h2>

              <button
                type="button"
                onClick={addInterest}
                className="rounded-full border border-cyan-300 px-5 py-2 text-sm font-bold text-cyan-300 transition hover:bg-cyan-300 hover:text-black"
              >
                Add
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {content.researchInterests.map((interest, index) => (
                <div key={index} className="flex gap-3">
                  <input
                    value={interest}
                    onChange={(e) => updateInterest(index, e.target.value)}
                    placeholder="Research interest"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                  />

                  <button
                    type="button"
                    onClick={() => removeInterest(index)}
                    className="rounded-xl border border-red-400/40 px-4 text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 shadow-[0_0_35px_rgba(124,58,237,0.2)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-black text-white">
                Work Experience
              </h2>

              <button
                type="button"
                onClick={addWorkExperience}
                className="rounded-full border border-cyan-300 px-5 py-2 text-sm font-bold text-cyan-300 transition hover:bg-cyan-300 hover:text-black"
              >
                Add
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {content.workExperience.map((work, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      placeholder="Company Name"
                      value={work.company}
                      onChange={(e) =>
                        updateWorkExperience(
                          index,
                          "company",
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Designation"
                      value={work.designation}
                      onChange={(e) =>
                        updateWorkExperience(
                          index,
                          "designation",
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
                    />

                    <input
                      placeholder="Time Frame"
                      value={work.timeFrame}
                      onChange={(e) =>
                        updateWorkExperience(
                          index,
                          "timeFrame",
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300 sm:col-span-2"
                    />

                    <textarea
                      placeholder="Responsibilities"
                      value={work.responsibilities}
                      onChange={(e) =>
                        updateWorkExperience(
                          index,
                          "responsibilities",
                          e.target.value
                        )
                      }
                      rows={4}
                      className="resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300 sm:col-span-2"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeWorkExperience(index)}
                    className="mt-4 rounded-full border border-red-400/40 px-5 py-2 text-sm font-bold text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Career Goal */}
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 shadow-[0_0_35px_rgba(124,58,237,0.2)]">
            <label className="block text-sm font-bold text-cyan-300">
              Career Goal
            </label>

            <textarea
              value={content.careerGoal}
              onChange={(e) => {
                setContent({ ...content, careerGoal: e.target.value });
                setSaved(false);
              }}
              rows={5}
              className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-300"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-8 py-3 font-bold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/20 px-8 py-3 font-bold text-white transition hover:bg-white hover:text-black"
          >
            Reset Form
          </button>
        </div>

        {saved && (
          <p className="mt-5 rounded-2xl border border-green-400/30 bg-green-500/10 px-5 py-3 text-sm font-semibold text-green-300">
            Saved successfully.
          </p>
        )}

        {error && (
          <p className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-300">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}