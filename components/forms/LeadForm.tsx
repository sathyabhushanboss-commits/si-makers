"use client";

import { useState } from "react";

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    email: "",
    collection: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log(data);

      alert(
        "Premium consultation request submitted successfully!"
      );

      setFormData({
        name: "",
        phone: "",
        whatsapp: "",
        email: "",
        collection: "",
      });
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="
      section-padding
      bg-black
    "
    >
      <div
        className="
        container-custom
        max-w-4xl
      "
      >
        <div
          className="
          bg-[#111111]
          border
          border-[#D4AF37]/30
          rounded-3xl
          p-10
          md:p-16
        "
        >
          {/* HEADING */}
          <div className="text-center mb-12">
            <p
              className="
              gold-text
              tracking-[4px]
              mb-4
            "
            >
              PREMIUM CONSULTATION
            </p>

            <h2
              className="
              heading-font
              text-4xl
              md:text-5xl
              font-bold
              mb-6
            "
            >
              Get Exclusive Luxury Updates
            </h2>

            <p className="text-gray-400">
              Join our premium client network
              for exclusive collections and
              fashion trends.
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-6
          "
          >
            {/* NAME */}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-xl
              p-4
              outline-none
              focus:border-[#D4AF37]
            "
            />

            {/* PHONE */}
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              required
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-xl
              p-4
              outline-none
              focus:border-[#D4AF37]
            "
            />

            {/* WHATSAPP */}
            <input
              type="text"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="WhatsApp Number"
              required
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-xl
              p-4
              outline-none
              focus:border-[#D4AF37]
            "
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-xl
              p-4
              outline-none
              focus:border-[#D4AF37]
            "
            />

            {/* COLLECTION */}
            <select
              name="collection"
              value={formData.collection}
              onChange={handleChange}
              required
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-xl
              p-4
              outline-none
              focus:border-[#D4AF37]
              md:col-span-2
            "
            >
              <option value="">
                Select Collection
              </option>

              <option>
                Royal Sherwani
              </option>

              <option>
                Luxury Tuxedo
              </option>

              <option>
                Indo Western
              </option>

              <option>
                Jodhpuri Style
              </option>
            </select>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
              gold-button
              md:col-span-2
              py-4
              rounded-xl
              font-semibold
              text-lg
            "
            >
              {loading
                ? "SUBMITTING..."
                : "SUBMIT PREMIUM REQUEST"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}