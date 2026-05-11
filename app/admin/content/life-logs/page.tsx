"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type LifeLog = {
  _id?: string;
  type: "book" | "movie" | "course" | "other";
  title: string;
  subtitle: string;
  review: string;
  rating: number;
  imageUrl: string;
  completedDate: string;
};

const emptyForm: LifeLog = {
  type: "book",
  title: "",
  subtitle: "",
  review: "",
  rating: 5,
  imageUrl: "",
  completedDate: "",
};

const categories = [
  { label: "Book", value: "book" },
  { label: "Movie", value: "movie" },
  { label: "Course", value: "course" },
  { label: "Other", value: "other" },
] as const;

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

export default function LifeLogsAdminPage() {
  const [logs, setLogs] = useState<LifeLog[]>([]);
  const [form, setForm] = useState<LifeLog>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchLogs = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/life-logs", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch life logs");
      }

      const data = await res.json();
      setLogs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleChange = (
    field: keyof LifeLog,
    value: string | number
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file only.");
      return;
    }

    try {
      setUploading(true);

      const cloudinaryUrl = await uploadToCloudinary(file);

      setForm((prev) => ({
        ...prev,
        imageUrl: cloudinaryUrl,
      }));
    } catch (error) {
      console.error(error);
      alert("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const saveLog = async () => {
    if (!form.title.trim()) {
      alert("Title is required.");
      return;
    }

    try {
      setSaving(true);

      const res = await fetch("/api/life-logs", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingId
            ? {
                ...form,
                _id: editingId,
              }
            : form
        ),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      resetForm();
      await fetchLogs();
    } catch (error) {
      console.error(error);
      alert("Failed to save life log.");
    } finally {
      setSaving(false);
    }
  };

  const editLog = (log: LifeLog) => {
    setEditingId(log._id || null);

    setForm({
      type: log.type || "book",
      title: log.title || "",
      subtitle: log.subtitle || "",
      review: log.review || "",
      rating: Number(log.rating) || 5,
      imageUrl: log.imageUrl || "",
      completedDate: log.completedDate || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteLog = async (id?: string) => {
    if (!id) return;

    const confirmDelete = confirm("Are you sure you want to delete this log?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/life-logs?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      await fetchLogs();
    } catch (error) {
      console.error(error);
      alert("Failed to delete life log.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 transition-colors duration-300 sm:px-8 dark:bg-[#050505] dark:text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Life Logs Manager
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600 dark:text-gray-300">
          Add books, movies, courses, and personal logs with Cloudinary images,
          ratings, completion dates, and short reviews.
        </p>

        {/* FORM */}
        <section className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">
            {editingId ? "Edit Life Log" : "Add New Life Log"}
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <select
              value={form.type}
              onChange={(e) =>
                handleChange("type", e.target.value as LifeLog["type"])
              }
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none focus:border-cyan-400 dark:border-white/10 dark:bg-white/10"
            >
              {categories.map((cat) => (
                <option
                  key={cat.value}
                  value={cat.value}
                  className="text-black"
                >
                  {cat.label}
                </option>
              ))}
            </select>

            <input
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Title"
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none placeholder:text-slate-400 focus:border-cyan-400 dark:border-white/10 dark:bg-white/10 dark:placeholder:text-gray-500"
            />

            <input
              value={form.subtitle}
              onChange={(e) => handleChange("subtitle", e.target.value)}
              placeholder="Author / Director / Platform"
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none placeholder:text-slate-400 focus:border-cyan-400 dark:border-white/10 dark:bg-white/10 dark:placeholder:text-gray-500"
            />

            <input
              type="date"
              value={form.completedDate}
              onChange={(e) => handleChange("completedDate", e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none focus:border-cyan-400 dark:border-white/10 dark:bg-white/10"
            />

            <input
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={(e) => handleChange("rating", Number(e.target.value))}
              placeholder="Rating 1-5"
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none focus:border-cyan-400 dark:border-white/10 dark:bg-white/10"
            />

            <input
              value={form.imageUrl}
              onChange={(e) => handleChange("imageUrl", e.target.value)}
              placeholder="Image URL"
              className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none placeholder:text-slate-400 focus:border-cyan-400 dark:border-white/10 dark:bg-white/10 dark:placeholder:text-gray-500"
            />

            <textarea
              value={form.review}
              onChange={(e) => handleChange("review", e.target.value)}
              placeholder="Short review / reflection"
              rows={5}
              className="resize-none rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 outline-none placeholder:text-slate-400 focus:border-cyan-400 md:col-span-2 dark:border-white/10 dark:bg-white/10 dark:placeholder:text-gray-500"
            />

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-cyan-500/40 bg-cyan-50 px-6 py-10 text-center transition hover:bg-cyan-100 md:col-span-2 dark:border-cyan-300/40 dark:bg-white/5 dark:hover:bg-white/10">
              <span className="text-lg font-bold text-cyan-700 dark:text-cyan-300">
                {uploading ? "Uploading..." : "Upload Image to Cloudinary"}
              </span>

              <span className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                Book cover, movie poster, course certificate, or personal photo
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>

            {form.imageUrl && (
              <div className="md:col-span-2">
                <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-white/5">
                  <Image
                    src={form.imageUrl}
                    alt="Preview"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 md:col-span-2">
              <button
                type="button"
                onClick={saveLog}
                disabled={saving || uploading}
                className="rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-8 py-3 font-bold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Log"
                    : "Add Log"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-slate-200 bg-slate-100 px-8 py-3 font-bold text-slate-800 transition hover:bg-slate-200 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
        </section>

        {/* LIST */}
        <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg dark:border-purple-500/30 dark:bg-[#1d2a3d] dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Saved Life Logs</h2>

          <div className="mt-6 space-y-5">
            {loading ? (
              <p className="text-slate-500 dark:text-gray-400">
                Loading life logs...
              </p>
            ) : logs.length === 0 ? (
              <p className="text-slate-500 dark:text-gray-400">
                No life logs added yet.
              </p>
            ) : (
              logs.map((log) => (
                <div
                  key={log._id}
                  className="flex flex-col gap-5 rounded-2xl bg-slate-100 p-5 dark:bg-white/5 md:flex-row"
                >
                  <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-white md:w-40 dark:bg-black/20">
                    {log.imageUrl ? (
                      <Image
                        src={log.imageUrl}
                        alt={log.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-slate-400 dark:text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                      {log.type}
                    </p>

                    <h3 className="mt-2 text-2xl font-black">{log.title}</h3>

                    <p className="mt-1 text-sm text-purple-700 dark:text-purple-200">
                      {log.subtitle}
                    </p>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                      {log.review}
                    </p>

                    <p className="mt-3 text-sm text-slate-500 dark:text-gray-400">
                      Completed: {log.completedDate || "Not selected"} • Rating:{" "}
                      {log.rating}/5
                    </p>

                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={() => editLog(log)}
                        className="rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-black transition hover:bg-cyan-200"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteLog(log._id)}
                        className="rounded-full border border-red-400/40 bg-red-500/10 px-5 py-2 text-sm font-bold text-red-600 transition hover:bg-red-500/20 dark:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}