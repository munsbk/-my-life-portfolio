"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Cropper, { Area } from "react-easy-crop";

type HomeContent = {
  _id?: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
};

const emptyContent: HomeContent = {
  title: "",
  subtitle: "",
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

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", reject);
    image.src = url;
  });
}

async function getCroppedImage(
  imageSrc: string,
  croppedAreaPixels: Area
): Promise<File> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas context not found");
  }

  canvas.width = croppedAreaPixels.width;
  canvas.height = croppedAreaPixels.height;

  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    croppedAreaPixels.width,
    croppedAreaPixels.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Canvas is empty"));
        return;
      }

      resolve(
        new File([blob], "home-cropped-image.jpg", {
          type: "image/jpeg",
        })
      );
    }, "image/jpeg");
  });
}

export default function HomeContentPage() {
  const [content, setContent] = useState<HomeContent>(emptyContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [selectedImage, setSelectedImage] = useState<string>("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedPixels, setCroppedPixels] = useState<Area | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const fetchHomeContent = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/home-content", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch home content");
      }

      const data = await res.json();

      if (data) {
        setContent({
          title: data.title || "",
          subtitle: data.subtitle || "",
          description: data.description || "",
          image: data.image || "",
          _id: data._id,
        });
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load homepage content.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomeContent();
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setSelectedImage(previewUrl);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    e.target.value = "";
  };

  const cropAndUploadImage = async () => {
    if (!selectedImage || !croppedPixels) {
      alert("Please select and crop an image first.");
      return;
    }

    try {
      setUploadingImage(true);

      const croppedFile = await getCroppedImage(selectedImage, croppedPixels);
      const cloudinaryUrl = await uploadToCloudinary(croppedFile);

      setContent((prev) => ({
        ...prev,
        image: cloudinaryUrl,
      }));

      URL.revokeObjectURL(selectedImage);
      setSelectedImage("");
    } catch (error) {
      console.error(error);
      alert("Image crop/upload failed.");
    } finally {
      setUploadingImage(false);
    }
  };

  const saveContent = async () => {
    if (!content.title.trim()) {
      alert("Main title is required.");
      return;
    }

    try {
      setSaving(true);

      const res = await fetch("/api/home-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(content),
      });

      if (!res.ok) {
        throw new Error("Failed to save content");
      }

      await fetchHomeContent();
      alert("Homepage content updated successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to save homepage content.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-black sm:text-5xl">
          Edit Home Page
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Update the hero section content shown on your homepage.
        </p>

        <div className="mt-8 grid gap-5 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          {loading ? (
            <p className="text-gray-300">Loading homepage content...</p>
          ) : (
            <>
              <input
                placeholder="Subtitle"
                value={content.subtitle}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    subtitle: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-500"
              />

              <input
                placeholder="Main title"
                value={content.title}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-500"
              />

              <textarea
                placeholder="Homepage description"
                rows={6}
                value={content.description}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none placeholder:text-gray-500"
              />

              <div className="rounded-2xl border border-dashed border-white/30 bg-black/20 p-5">
                <label className="block text-sm font-semibold text-gray-200">
                  Upload & Crop Home Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="mt-4 block w-full text-sm text-gray-300 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-5 file:py-2 file:font-semibold file:text-black hover:file:bg-purple-100"
                />

                {selectedImage && (
                  <div className="mt-5">
                    <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-black">
                      <Cropper
                        image={selectedImage}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={(_, croppedAreaPixels) =>
                          setCroppedPixels(croppedAreaPixels)
                        }
                      />
                    </div>

                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={0.1}
                      value={zoom}
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="mt-4 w-full"
                    />

                    <button
                      onClick={cropAndUploadImage}
                      disabled={uploadingImage}
                      className="mt-4 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-black disabled:opacity-60"
                    >
                      {uploadingImage ? "Uploading..." : "Crop & Upload"}
                    </button>
                  </div>
                )}

                {content.image && (
                  <div className="relative mt-5 h-64 w-full overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={content.image}
                      alt="Home preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <button
                onClick={saveContent}
                disabled={saving || uploadingImage}
                className="rounded-xl bg-white px-5 py-3 font-bold text-black transition hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Home Content"}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}