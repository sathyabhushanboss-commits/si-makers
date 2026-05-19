"use client";

import { useEffect, useState } from "react";

export default function EmailPage() {
  const [leads, setLeads] = useState([]);

  const [subject, setSubject] =
    useState("");

  const [message, setMessage] =
    useState("");

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    const res = await fetch(
      "/api/admin/leads"
    );

    const data = await res.json();

    setLeads(data.data || []);
  };

  const sendNewsletter = async () => {
    if (!subject || !message) {
      alert(
        "Please fill subject and message"
      );

      return;
    }

    alert(
      "Email newsletter system ready.\n\nNext step: integrate email provider."
    );

    console.log({
      totalAudience: leads.length,
      subject,
      message,
      customers: leads,
    });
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
          EMAIL NEWSLETTER
        </p>

        <h1
          className="
          text-5xl
          heading-font
          font-bold
        "
        >
          Luxury Email Campaign System
        </h1>
      </div>

      {/* AUDIENCE CARD */}
      <div
        className="
        bg-[#111111]
        border
        border-[#D4AF37]/20
        rounded-2xl
        p-8
        mb-10
      "
      >
        <h2 className="text-2xl mb-3">
          Total Email Audience
        </h2>

        <p
          className="
          text-5xl
          text-[#D4AF37]
          font-bold
        "
        >
          {leads.length}
        </p>
      </div>

      {/* EMAIL FORM */}
      <div
        className="
        bg-[#111111]
        border
        border-[#D4AF37]/20
        rounded-2xl
        p-8
      "
      >
        <h2
          className="
          text-3xl
          heading-font
          mb-6
        "
        >
          Create Newsletter
        </h2>

        {/* SUBJECT */}
        <input
          type="text"
          placeholder="Newsletter Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          className="
          w-full
          bg-black
          border
          border-[#D4AF37]/20
          rounded-xl
          p-5
          outline-none
          focus:border-[#D4AF37]
          mb-6
        "
        />

        {/* MESSAGE */}
        <textarea
          placeholder="Enter premium newsletter message..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          rows={10}
          className="
          w-full
          bg-black
          border
          border-[#D4AF37]/20
          rounded-2xl
          p-6
          outline-none
          focus:border-[#D4AF37]
          mb-6
        "
        />

        {/* BUTTON */}
        <button
          onClick={sendNewsletter}
          className="
          bg-[#D4AF37]
          hover:opacity-90
          text-black
          px-8
          py-4
          rounded-xl
          font-semibold
        "
        >
          Send Email Newsletter
        </button>
      </div>
    </main>
  );
}