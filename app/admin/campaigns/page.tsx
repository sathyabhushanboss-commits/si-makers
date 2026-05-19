"use client";

import { useEffect, useState } from "react";

export default function CampaignsPage() {
  const [leads, setLeads] = useState([]);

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

  const sendCampaign = async () => {
    if (!message) {
      alert(
        "Please enter campaign message"
      );

      return;
    }

    alert(
      "WhatsApp campaign system ready.\n\nNext step: integrate WhatsApp API."
    );

    console.log({
      totalCustomers: leads.length,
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
          WHATSAPP CAMPAIGNS
        </p>

        <h1
          className="
          text-5xl
          heading-font
          font-bold
        "
        >
          Marketing Campaign Dashboard
        </h1>
      </div>

      {/* STATS */}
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
          Total Campaign Audience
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

      {/* MESSAGE BOX */}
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
          Create Campaign
        </h2>

        <textarea
          placeholder="Enter premium WhatsApp campaign message..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          rows={8}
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

        <button
          onClick={sendCampaign}
          className="
          bg-[#25D366]
          hover:opacity-90
          px-8
          py-4
          rounded-xl
          font-semibold
          text-black
        "
        >
          Send WhatsApp Campaign
        </button>
      </div>
    </main>
  );
}