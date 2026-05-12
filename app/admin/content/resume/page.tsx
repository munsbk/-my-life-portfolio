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
  const [customFileName, setCustomFileName] = useState("");

  useEffect(() => {
    fetchResume();
  }, []);

  async function fetchResume() {
    try {
      const res = await fetch("/api/resume", {
        cache: "no-store",
      });

      const data = await res.json();

      if (data?.fileUrl) {
        setResume(data);
        setCustomFileName(data.fileName || "");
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

      const finalFileName =
        customFileName.trim() ||
        file.name.replace(/\.pdf$/i, "") ||
        "Resume";

      const newResume: ResumeData = {
        fileName: finalFileName.endsWith(".pdf")
          ? finalFileName
          : `${finalFileName}.pdf`,
        fileUrl: cloudinaryUrl,
        uploadedAt: new Date().toLocaleDateString(),
      };

      const res = await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newResume),
      });

      if (!res.ok) {
        throw new Error("Failed to save resume data");
      }

      setResume(newResume);
      setCustomFileName(newResume.fileName);

      alert("Resume uploaded successfully.");
    } catch (error) {
      console.error(error);
      alert("Resume upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRename = async () => {
    if (!resume) return;

    if (!customFileName.trim()) {
      alert("File name cannot be empty.");
      return;
    }

    const updatedResume: ResumeData = {
      ...resume,
      fileName: customFileName.trim().endsWith(".pdf")
        ? customFileName.trim()
        : `${customFileName.trim()}.pdf`,
    };

    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedResume),
      });

      if (!res.ok) {
        throw new Error("Rename failed");
      }

      setResume(updatedResume);
      setCustomFileName(updatedResume.fileName);

      alert("Resume renamed successfully.");
    } catch (error) {
      console.error(error);
      alert("Rename failed. Please try again.");
    }
  };

  const handleDelete = async () => {
    await fetch("/api/resume", {
      method: "DELETE",
    });

    setResume(null);
    setCustomFileName("");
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
          Upload, rename, and manage the resume shown on your public website.
        </p>

        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Upload Resume</h2>

          <input
            type="text"
            placeholder="Custom resume name, e.g. My Resume 2026"
            value={customFileName}
            onChange={(e) => setCustomFileName(e.target.value)}
            className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 text-sm font-medium text-slate-900 outline-none transition focus:border-cyan-500 dark:border-white/20 dark:bg-black/20 dark:text-white"
          />

          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-cyan-500/40 bg-cyan-50 px-6 py-10 text-center transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:hover:bg-white/10">
            <span className="text-lg font-bold text-cyan-700 dark:text-cyan-300">
              {uploading ? "Uploading..." : "Click to Upload PDF"}
            </span>

            <span className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              The uploaded file will be saved using the custom name above.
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

            <div className="mt-6">
              <label className="text-sm font-bold text-slate-600 dark:text-gray-300">
                Rename Current Resume
              </label>

              <input
                type="text"
                value={customFileName}
                onChange={(e) => setCustomFileName(e.target.value)}
                className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 text-sm font-medium text-slate-900 outline-none transition focus:border-purple-500 dark:border-white/20 dark:bg-black/20 dark:text-white"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleRename}
                className="cursor-pointer rounded-full border border-purple-400/40 bg-purple-500/10 px-6 py-3 text-sm font-bold text-purple-600 transition hover:bg-purple-500 hover:text-white dark:text-purple-300"
              >
                Rename
              </button>

              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-bold transition hover:bg-slate-200 dark:border-white/20 dark:bg-white/10 dark:hover:bg-white/20"
              >
                View Resume
              </a>

              <button
                type="button"
                onClick={handleDelete}
                className="cursor-pointer rounded-full border border-red-400/40 bg-red-500/10 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-500 hover:text-white"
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