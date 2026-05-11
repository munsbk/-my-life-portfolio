"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Project = {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  status: string;
  tech: string;
  image?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string;
  githubUrl?: string;
  liveUrl?: string;
};

const emptyForm: Project = {
  title: "",
  slug: "",
  description: "",
  status: "",
  tech: "",
  image: "",
  overview: "",
  problem: "",
  solution: "",
  features: "",
  githubUrl: "",
  liveUrl: "",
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

const makeSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<Project>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const fetchProjects = async () => {
    try {
      setLoadingProjects(true);

      const res = await fetch("/api/projects", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      alert("Failed to load projects from MongoDB.");
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const updateForm = (field: keyof Project, value: string) => {
    if (field === "title") {
      setForm((prev) => ({
        ...prev,
        title: value,
        slug: makeSlug(value),
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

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
      alert("Project image upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const saveProject = async () => {
    if (!form.title.trim()) {
      alert("Project title is required.");
      return;
    }

    try {
      setSaving(true);

      const projectToSave: Project = {
        ...form,
        slug: form.slug || makeSlug(form.title),
      };

      const res = await fetch(
        editingId ? `/api/projects/${editingId}` : "/api/projects",
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(projectToSave),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to save project");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchProjects();

      alert(editingId ? "Project updated successfully." : "Project added successfully.");
    } catch (error) {
      console.error(error);
      alert("Project save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const editProject = (project: Project) => {
    setForm({
      ...emptyForm,
      ...project,
    });

    setEditingId(project._id || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteProject = async (projectId?: string) => {
    if (!projectId) {
      alert("Project ID missing.");
      return;
    }

    const confirmDelete = confirm("Are you sure you want to delete this project?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete project");
      }

      if (editingId === projectId) {
        cancelEdit();
      }

      await fetchProjects();
      alert("Project deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Project delete failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1b0033] via-[#08000f] to-[#22003d] px-4 py-10 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black sm:text-5xl">Manage Projects</h1>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
          Add, edit, and manage your portfolio projects. Data is saved
          permanently in MongoDB and images are stored in Cloudinary.
        </p>

        <div className="mt-8 grid gap-5 rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl shadow-purple-900/40 backdrop-blur sm:p-7">
          <h2 className="text-2xl font-black">
            {editingId ? "Edit Project" : "Add New Project"}
          </h2>

          <input
            placeholder="Project title"
            value={form.title}
            onChange={(e) => updateForm("title", e.target.value)}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <input
            placeholder="Auto-generated slug"
            value={form.slug}
            onChange={(e) => updateForm("slug", makeSlug(e.target.value))}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <textarea
            placeholder="Short description for project card"
            value={form.description}
            onChange={(e) => updateForm("description", e.target.value)}
            rows={3}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <input
            placeholder="Status: Ongoing / Completed / Planned"
            value={form.status}
            onChange={(e) => updateForm("status", e.target.value)}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <input
            placeholder="Tech stack: Next.js, TypeScript, Tailwind"
            value={form.tech}
            onChange={(e) => updateForm("tech", e.target.value)}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <div className="rounded-2xl border border-dashed border-white/30 bg-black/20 p-5">
            <label className="block text-sm font-semibold text-gray-200">
              Upload Project Image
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
                  alt="Project preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <textarea
            placeholder="Project overview / full introduction"
            value={form.overview}
            onChange={(e) => updateForm("overview", e.target.value)}
            rows={5}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <textarea
            placeholder="Problem this project solves"
            value={form.problem}
            onChange={(e) => updateForm("problem", e.target.value)}
            rows={4}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <textarea
            placeholder="Solution / how the project works"
            value={form.solution}
            onChange={(e) => updateForm("solution", e.target.value)}
            rows={4}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <textarea
            placeholder={`Key features, one per line:
Image upload support
Responsive UI
Admin controlled content`}
            value={form.features}
            onChange={(e) => updateForm("features", e.target.value)}
            rows={5}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <input
            placeholder="GitHub URL"
            value={form.githubUrl}
            onChange={(e) => updateForm("githubUrl", e.target.value)}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <input
            placeholder="Live demo URL"
            value={form.liveUrl}
            onChange={(e) => updateForm("liveUrl", e.target.value)}
            className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 focus:border-purple-400"
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={saveProject}
              disabled={uploading || saving}
              className="rounded-xl bg-white px-5 py-3 font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Project"
                  : "Add Project"}
            </button>

            {editingId && (
              <button
                onClick={cancelEdit}
                disabled={uploading || saving}
                className="rounded-xl border border-white/20 px-5 py-3 font-bold text-white transition duration-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-5">
          {loadingProjects && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              Loading projects from MongoDB...
            </p>
          )}

          {!loadingProjects && projects.length === 0 && (
            <p className="rounded-2xl border border-white/10 bg-white/10 p-5 text-gray-300">
              No projects added yet.
            </p>
          )}

          {projects.map((project) => (
            <div
              key={project._id || project.slug}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-xl shadow-purple-900/30 backdrop-blur"
            >
              {project.image && (
                <div className="relative h-64 w-full">
                  <Image
                    src={project.image}
                    alt={project.title || "Project image"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div>
                    <p className="inline-block rounded-full bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-200">
                      {project.status || "No status"}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold">
                      {project.title}
                    </h2>

                    <p className="mt-2 text-sm text-purple-200">
                      /projects/{project.slug}
                    </p>

                    <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-300">
                      {project.description}
                    </p>

                    <p className="mt-3 text-sm font-medium text-gray-400">
                      {project.tech}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => editProject(project)}
                      className="rounded-full border border-blue-400/40 px-4 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProject(project._id)}
                      className="rounded-full border border-red-400/40 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}