"use client";

import { useEffect, useState } from "react";

type PublicationType = "Journal" | "Conference" | "Under Review" | "";

type Publication = {
  _id?: string;
  title: string;
  journal: string;
  year: string;
  description: string;
  link: string;
  type: PublicationType;
};

const emptyForm: Publication = {
  title: "",
  journal: "",
  year: "",
  description: "",
  link: "",
  type: "",
};

const filters = ["All", "Journal", "Conference", "Under Review"] as const;
type FilterType = (typeof filters)[number];

export default function AdminPublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [form, setForm] = useState<Publication>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loadingPublications, setLoadingPublications] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const fetchPublications = async () => {
    try {
      setLoadingPublications(true);

      const res = await fetch("/api/publications", {
        cache: "no-store",
      });

      if (!res.ok) throw new Error("Failed to fetch publications");

      const data = await res.json();
      setPublications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load publications from MongoDB.");
    } finally {
      setLoadingPublications(false);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

  const filteredPublications =
    activeFilter === "All"
      ? publications
      : publications.filter((pub) => pub.type === activeFilter);

  const getCount = (filter: FilterType) => {
    if (filter === "All") return publications.length;
    return publications.filter((pub) => pub.type === filter).length;
  };

  const savePublication = async () => {
    if (!form.title.trim()) {
      alert("Title is required.");
      return;
    }

    if (!form.type) {
      alert("Please select publication type.");
      return;
    }

    try {
      setSaving(true);

      const publicationToSave: Publication = {
        title: form.title.trim(),
        journal: form.journal.trim(),
        year: form.year.trim(),
        description: form.description.trim(),
        link: form.link.trim(),
        type: form.type,
      };

      const res = await fetch(
        editingId ? `/api/publications/${editingId}` : "/api/publications",
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(publicationToSave),
        }
      );

      if (!res.ok) throw new Error("Failed to save publication");

      setForm(emptyForm);
      setEditingId(null);
      await fetchPublications();

      alert(editingId ? "Publication updated successfully." : "Publication added successfully.");
    } catch (error) {
      console.error(error);
      alert("Publication save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const editPublication = (publication: Publication) => {
    setForm({
      ...emptyForm,
      ...publication,
      type: publication.type || "",
    });

    setEditingId(publication._id || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const deletePublication = async (publicationId?: string) => {
    if (!publicationId) {
      alert("Publication ID missing.");
      return;
    }

    if (!confirm("Delete this publication?")) return;

    try {
      const res = await fetch(`/api/publications/${publicationId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete publication");

      if (editingId === publicationId) cancelEdit();

      await fetchPublications();
      alert("Publication deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Publication delete failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black sm:text-5xl">
          Manage Publications
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Add, edit, and manage your publications. Data is saved permanently in MongoDB.
        </p>

        <div className="mt-8 grid gap-5 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">
            {editingId ? "Edit Publication" : "Add Publication"}
          </h2>

          <input
            placeholder="Paper title"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                type: e.target.value as PublicationType,
              }))
            }
            className="cursor-pointer rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none"
          >
            <option value="" className="bg-[#1d2a3d]">
              Select publication type
            </option>
            <option value="Journal" className="bg-[#1d2a3d]">
              Journal
            </option>
            <option value="Conference" className="bg-[#1d2a3d]">
              Conference
            </option>
            <option value="Under Review" className="bg-[#1d2a3d]">
              Under Review
            </option>
          </select>

          <input
            placeholder="Journal / Conference name"
            value={form.journal}
            onChange={(e) => setForm((prev) => ({ ...prev, journal: e.target.value }))}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />

          <input
            placeholder="Year"
            value={form.year}
            onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />

          <textarea
            placeholder="Short description"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            rows={4}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />

          <input
            placeholder="Paper link / DOI / PDF link"
            value={form.link}
            onChange={(e) => setForm((prev) => ({ ...prev, link: e.target.value }))}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={savePublication}
              disabled={saving}
              className="cursor-pointer rounded-xl bg-white px-5 py-3 font-bold text-black transition hover:-translate-y-1 hover:bg-purple-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Publication" : "Add Publication"}
            </button>

            {editingId && (
              <button
                onClick={cancelEdit}
                disabled={saving}
                className="cursor-pointer rounded-xl border border-white/20 px-5 py-3 font-bold transition hover:-translate-y-1 hover:border-red-300 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 flex gap-3 overflow-x-auto pb-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`min-w-fit cursor-pointer rounded-full px-5 py-3 font-bold transition hover:-translate-y-1 hover:shadow-lg ${
                activeFilter === filter
                  ? "bg-purple-400 text-black"
                  : "border border-white/20 bg-white/10 text-white hover:border-purple-300 hover:text-purple-200"
              }`}
            >
              {filter} ({getCount(filter)})
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-5">
          {loadingPublications && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              Loading publications from MongoDB...
            </p>
          )}

          {!loadingPublications && filteredPublications.length === 0 && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              No {activeFilter === "All" ? "publications" : activeFilter} added yet.
            </p>
          )}

          {filteredPublications.map((pub) => (
            <div
              key={pub._id}
              className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
            >
              <span className="rounded-full bg-purple-400/20 px-3 py-1 text-sm font-bold text-purple-200">
                {pub.type || "Publication"}
              </span>

              <h2 className="mt-3 text-2xl font-black">{pub.title}</h2>

              <p className="mt-2 text-cyan-300">
                {pub.journal} {pub.year && `• ${pub.year}`}
              </p>

              <p className="mt-3 text-gray-300">{pub.description}</p>

              {pub.link && (
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block cursor-pointer text-sm font-bold text-purple-300 underline transition hover:text-purple-100"
                >
                  View Publication →
                </a>
              )}

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => editPublication(pub)}
                  className="cursor-pointer rounded-full border border-blue-400/40 px-4 py-2 text-blue-300 transition hover:bg-blue-400 hover:text-black"
                >
                  Edit
                </button>

                <button
                  onClick={() => deletePublication(pub._id)}
                  className="cursor-pointer rounded-full border border-red-400/40 px-4 py-2 text-red-300 transition hover:bg-red-400 hover:text-black"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}