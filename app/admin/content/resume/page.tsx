"use client";

import { useEffect, useState } from "react";

type ResumeData = {
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
};

async function uploadToCloudinary(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Upload failed");
  }

  const data = await res.json();
  return data.url as string;
}

export default function ResumeAdminPage() {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchResume();
  }, []);

  async function fetchResume() {
    try {
      const res = await fetch("/api/resume");
      const data = await res.json();

      if (data?.fileUrl) {
        setResume(data);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF resume only.");
      return;
    }

    try {
      setUploading(true);

      const cloudinaryUrl = await uploadToCloudinary(file);

      const newResume: ResumeData = {
        fileName: file.name,
        fileUrl: cloudinaryUrl,
        uploadedAt: new Date().toLocaleDateString(),
      };

      await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newResume),
      });

      setResume(newResume);
    } catch (error) {
      console.error(error);
      alert("Resume upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async () => {
    await fetch("/api/resume", {
      method: "DELETE",
    });

    setResume(null);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 transition-colors duration-300 sm:px-8 dark:bg-[#050505] dark:text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Resume Manager
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600 dark:text-gray-300">
          Upload and manage the resume shown on your public website.
        </p>

        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Upload Resume</h2>

          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-cyan-500/40 bg-cyan-50 px-6 py-10 text-center transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:hover:bg-white/10">
            <span className="text-lg font-bold text-cyan-700 dark:text-cyan-300">
              {uploading ? "Uploading..." : "Click to Upload PDF"}
            </span>

            <input
              type="file"
              accept="application/pdf"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        {resume && (
          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d]">
            <h2 className="text-2xl font-black">Current Resume</h2>

            <div className="mt-5 rounded-2xl bg-slate-100 p-5 dark:bg-white/5">
              <p className="font-bold">{resume.fileName}</p>

              <p className="mt-2 text-sm">
                Uploaded: {resume.uploadedAt}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-bold"
              >
                View Resume
              </a>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-full border border-red-400/40 bg-red-500/10 px-6 py-3 text-sm font-bold text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}