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
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      try {
        setResume(JSON.parse(saved));
      } catch {
        setResume(null);
      }
    }
  }, []);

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

      localStorage.setItem("resumeData", JSON.stringify(newResume));
      setResume(newResume);
    } catch (error) {
      console.error(error);
      alert("Resume upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = () => {
    localStorage.removeItem("resumeData");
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

          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
            Upload your resume in PDF format. The file will be uploaded to
            Cloudinary and saved as a permanent URL.
          </p>

          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-cyan-500/40 bg-cyan-50 px-6 py-10 text-center transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:hover:bg-white/10">
            <span className="text-lg font-bold text-cyan-700 dark:text-cyan-300">
              {uploading ? "Uploading..." : "Click to Upload PDF"}
            </span>

            <span className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              Only PDF files are supported
            </span>

            <input
              type="file"
              accept="application/pdf"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>

          {uploading && (
            <p className="mt-5 text-sm font-semibold text-yellow-600 dark:text-yellow-300">
              Uploading resume to Cloudinary...
            </p>
          )}
        </div>

        {resume && (
          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            <h2 className="text-2xl font-black">Current Resume</h2>

            <div className="mt-5 rounded-2xl bg-slate-100 p-5 dark:bg-white/5">
              <p className="text-sm text-slate-500 dark:text-gray-400">
                File Name
              </p>
              <p className="mt-1 break-words font-bold text-slate-900 dark:text-white">
                {resume.fileName}
              </p>

              <p className="mt-4 text-sm text-slate-500 dark:text-gray-400">
                Uploaded Date
              </p>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">
                {resume.uploadedAt}
              </p>

              <p className="mt-4 text-sm text-slate-500 dark:text-gray-400">
                Cloudinary URL
              </p>
              <p className="mt-1 break-all text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                {resume.fileUrl}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-200 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                View Resume →
              </a>

              <a
                href={resume.fileUrl}
                download={resume.fileName}
                className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-200"
              >
                Download
              </a>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-full border border-red-400/40 bg-red-500/10 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-500/20 dark:text-red-300"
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