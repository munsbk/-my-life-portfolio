"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Achievement = {
  _id?: string;
  title: string;
  category: string;
  date: string;
  description: string;
  image?: string;
};

const emptyForm: Achievement = {
  title: "",
  category: "",
  date: "",
  description: "",
  image: "",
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

export default function AdminAchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [form, setForm] = useState<Achievement>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingAchievements, setLoadingAchievements] = useState(true);

  const fetchAchievements = async () => {
    try {
      setLoadingAchievements(true);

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
      alert("Failed to load achievements from MongoDB.");
    } finally {
      setLoadingAchievements(false);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const cloudinaryUrl = await uploadToCloudinary(file);

      setForm((prev) => ({
        ...prev,
        image: cloudinaryUrl,
      }));
    } catch (error) {
      console.error(error);
      alert("Achievement image upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const saveAchievement = async () => {
    if (!form.title.trim()) {
      alert("Title is required.");
      return;
    }

    try {
      setSaving(true);

      const achievementToSave: Achievement = {
        title: form.title.trim(),
        category: form.category,
        date: form.date,
        description: form.description,
        image: form.image || "",
      };

      const res = await fetch(
        editingId ? `/api/achievements/${editingId}` : "/api/achievements",
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(achievementToSave),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to save achievement");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchAchievements();

      alert(
        editingId
          ? "Achievement updated successfully."
          : "Achievement added successfully."
      );
    } catch (error) {
      console.error(error);
      alert("Achievement save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const editAchievement = (achievement: Achievement) => {
    setForm({
      ...emptyForm,
      ...achievement,
    });

    setEditingId(achievement._id || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteAchievement = async (achievementId?: string) => {
    if (!achievementId) {
      alert("Achievement ID missing.");
      return;
    }

    if (!confirm("Delete this achievement?")) return;

    try {
      const res = await fetch(`/api/achievements/${achievementId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete achievement");
      }

      if (editingId === achievementId) {
        cancelEdit();
      }

      await fetchAchievements();
      alert("Achievement deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Achievement delete failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black sm:text-5xl">
          Manage Achievements
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Add, edit, and manage your achievements. Data is saved permanently in
          MongoDB and images are stored in Cloudinary.
        </p>

        <div className="mt-8 grid gap-5 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">
            {editingId ? "Edit Achievement" : "Add Achievement"}
          </h2>

          <input
            placeholder="Achievement title"
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-400"
          />

          <input
            placeholder="Category: Education / Award / Certificate"
            value={form.category}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, category: e.target.value }))
            }
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-400"
          />

          <input
            placeholder="Date / Year"
            value={form.date}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, date: e.target.value }))
            }
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-400"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            rows={4}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-400"
          />

          <div className="rounded-2xl border border-dashed border-white/30 bg-black/20 p-5">
            <label className="block text-sm font-semibold text-gray-200">
              Upload Achievement Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploading}
              className="mt-4 block w-full text-sm text-gray-300 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-5 file:py-2 file:font-semibold file:text-black hover:file:bg-purple-100 disabled:opacity-60"
            />

            {uploading && (
              <p className="mt-4 text-sm font-semibold text-yellow-300">
                Uploading image to Cloudinary...
              </p>
            )}

            {form.image && (
              <div className="relative mt-5 h-64 w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={form.image}
                  alt="Achievement preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={saveAchievement}
              disabled={uploading || saving}
              className="rounded-xl bg-white px-5 py-3 font-bold text-black transition hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Achievement"
                  : "Add Achievement"}
            </button>

            {editingId && (
              <button
                onClick={cancelEdit}
                disabled={uploading || saving}
                className="rounded-xl border border-white/20 px-5 py-3 font-bold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {loadingAchievements && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              Loading achievements from MongoDB...
            </p>
          )}

          {!loadingAchievements && achievements.length === 0 && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              No achievements added yet.
            </p>
          )}

          {achievements.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d]"
            >
              {item.image && (
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image}
                    alt={item.title || "Achievement image"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6">
                <p className="inline-block rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200">
                  {item.category || "Achievement"}
                </p>

                <h2 className="mt-4 text-2xl font-black">{item.title}</h2>

                <p className="mt-2 text-purple-200">{item.date}</p>

                <p className="mt-3 text-gray-300">{item.description}</p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => editAchievement(item)}
                    className="rounded-full border border-blue-400/40 px-4 py-2 text-blue-300 transition hover:bg-blue-500 hover:text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteAchievement(item._id)}
                    className="rounded-full border border-red-400/40 px-4 py-2 text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}