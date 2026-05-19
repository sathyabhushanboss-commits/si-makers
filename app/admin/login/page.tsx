"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/admin/login",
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

      if (!data.success) {
        alert(data.message);
        return;
      }

      // FULL PAGE REDIRECT
      window.location.href = "/admin";
    } catch (error) {
      console.log(error);

      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
      min-h-screen
      bg-black
      flex
      items-center
      justify-center
      p-6
    "
    >
      <div
        className="
        w-full
        max-w-md
        bg-[#111111]
        border
        border-[#D4AF37]/20
        rounded-3xl
        p-10
      "
      >
        {/* HEADER */}
        <p
          className="
          gold-text
          mb-4
          tracking-[4px]
        "
        >
          SI MAKERS ADMIN
        </p>

        <h1
          className="
          text-5xl
          heading-font
          mb-10
          text-white
        "
        >
          Secure Login
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="
            w-full
            bg-black
            border
            border-[#D4AF37]/20
            rounded-xl
            p-4
            outline-none
            focus:border-[#D4AF37]
            text-white
          "
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="
            w-full
            bg-black
            border
            border-[#D4AF37]/20
            rounded-xl
            p-4
            outline-none
            focus:border-[#D4AF37]
            text-white
          "
          />

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
            gold-button
            w-full
            py-4
            rounded-xl
            font-semibold
            text-black
          "
          >
            {loading
              ? "LOGGING IN..."
              : "LOGIN"}
          </button>
        </form>
      </div>
    </main>
  );
}