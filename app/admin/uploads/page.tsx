"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useState } from "react";

export default function UploadsPage() {
  const [imageUrl, setImageUrl] =
    useState("");

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [price, setPrice] =
    useState("");

  const [
    collection,
    setCollection,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  // SAVE OUTFIT
  const saveOutfit = async () => {
    if (
      !title ||
      !description ||
      !price ||
      !collection ||
      !imageUrl
    ) {
      alert(
        "Please fill all fields"
      );

      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "/api/admin/outfits",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title,
            description,
            price,
            collection,
            imageUrl,
          }),
        }
      );

      const data =
        await res.json();

      if (data.success) {
        alert(
          "Luxury outfit saved successfully!"
        );

        // RESET FORM
        setTitle("");
        setDescription("");
        setPrice("");
        setCollection("");
        setImageUrl("");
      } else {
        alert(
          "Failed to save outfit"
        );
      }
    } catch (error) {
      console.log(error);

      alert(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
      min-h-screen
      bg-black
      text-white
      p-10
    "
    >
      {/* HEADER */}
      <div className="mb-10">
        <p
          className="
          text-[#D4AF37]
          tracking-[4px]
          mb-4
        "
        >
          SI MAKERS CMS
        </p>

        <h1
          className="
          text-5xl
          heading-font
          font-bold
        "
        >
          Luxury Outfit Manager
        </h1>
      </div>

      {/* FORM CARD */}
      <div
        className="
        bg-[#111111]
        border
        border-[#D4AF37]/20
        rounded-2xl
        p-10
        max-w-4xl
      "
      >
        {/* TITLE */}
        <input
          type="text"
          placeholder="Outfit Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="
          w-full
          mb-6
          p-4
          rounded-xl
          bg-black
          border
          border-[#D4AF37]/20
          outline-none
          focus:border-[#D4AF37]
        "
        />

        {/* DESCRIPTION */}
        <textarea
          placeholder="Luxury outfit description..."
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          rows={5}
          className="
          w-full
          mb-6
          p-4
          rounded-xl
          bg-black
          border
          border-[#D4AF37]/20
          outline-none
          focus:border-[#D4AF37]
        "
        />

        {/* PRICE */}
        <input
          type="text"
          placeholder="Premium Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="
          w-full
          mb-6
          p-4
          rounded-xl
          bg-black
          border
          border-[#D4AF37]/20
          outline-none
          focus:border-[#D4AF37]
        "
        />

        {/* COLLECTION */}
        <input
          type="text"
          placeholder="Collection Name"
          value={collection}
          onChange={(e) =>
            setCollection(
              e.target.value
            )
          }
          className="
          w-full
          mb-8
          p-4
          rounded-xl
          bg-black
          border
          border-[#D4AF37]/20
          outline-none
          focus:border-[#D4AF37]
        "
        />

        {/* CLOUDINARY UPLOAD */}
        <CldUploadWidget
          uploadPreset="si-makers"
          onSuccess={(result: any) => {
            setImageUrl(
              result.info.secure_url
            );
          }}
        >
          {({
            open,
          }: {
            open: () => void;
          }) => {
            return (
              <button
                onClick={() => open()}
                className="
                bg-[#D4AF37]
                text-black
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:opacity-90
                mb-8
              "
              >
                Upload Outfit Image
              </button>
            );
          }}
        </CldUploadWidget>

        {/* IMAGE PREVIEW */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Preview"
            className="
            w-full
            rounded-2xl
            mb-8
            border
            border-[#D4AF37]/20
          "
          />
        )}

        {/* SAVE BUTTON */}
        <button
          onClick={saveOutfit}
          disabled={loading}
          className="
          w-full
          bg-[#D4AF37]
          text-black
          py-4
          rounded-xl
          font-bold
          text-lg
          hover:opacity-90
        "
        >
          {loading
            ? "Saving..."
            : "Save Luxury Outfit"}
        </button>
      </div>
    </main>
  );
}