"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminPage() {
  const [leads, setLeads] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [
    collectionFilter,
    setCollectionFilter,
  ] = useState("ALL");

  // FETCH LEADS
  const fetchLeads = async () => {
    const res = await fetch(
      "/api/admin/leads"
    );

    const data = await res.json();

    setLeads(data.data || []);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // DELETE LEAD
  const deleteLead = async (
    id: string
  ) => {
    const confirmDelete =
      confirm(
        "Delete this lead?"
      );

    if (!confirmDelete) return;

    await fetch(
      "/api/admin/leads",
      {
        method: "DELETE",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      }
    );

    fetchLeads();
  };

  // LOGOUT
  const logout = async () => {
    await fetch(
      "/api/admin/logout",
      {
        method: "POST",
      }
    );

    window.location.href =
      "/admin/login";
  };

  // COLLECTIONS
  const collections =
    useMemo(() => {
      const unique =
        new Set(
          leads.map(
            (lead: any) =>
              lead.collection
          )
        );

      return [
        "ALL",
        ...Array.from(unique),
      ];
    }, [leads]);

  // FILTERED LEADS
  const filteredLeads =
    leads.filter((lead: any) => {
      const matchesSearch =
        lead.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        lead.phone.includes(search);

      const matchesCollection =
        collectionFilter ===
        "ALL"
          ? true
          : lead.collection ===
            collectionFilter;

      return (
        matchesSearch &&
        matchesCollection
      );
    });

  // ANALYTICS DATA
  const collectionData =
    Object.entries(
      leads.reduce(
        (
          acc: any,
          lead: any
        ) => {
          acc[
            lead.collection
          ] =
            (acc[
              lead.collection
            ] || 0) + 1;

          return acc;
        },
        {}
      )
    ).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  const COLORS = [
    "#D4AF37",
    "#C0C0C0",
    "#CD7F32",
    "#FFFFFF",
    "#8884d8",
  ];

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
      <div
        className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
        mb-10
      "
      >
        <div>
          <p
            className="
            text-[#D4AF37]
            tracking-[4px]
            mb-4
          "
          >
            SI MAKERS ADMIN
          </p>

          <h1
            className="
            text-4xl
            lg:text-5xl
            heading-font
            font-bold
          "
          >
            Luxury CRM Dashboard
          </h1>
        </div>

        {/* ACTIONS */}
        <div
          className="
          flex
          gap-4
          flex-wrap
        "
        >
          <a
            href="/api/admin/export"
            className="
            bg-[#D4AF37]
            text-black
            px-6
            py-3
            rounded-xl
            font-semibold
          "
          >
            Export CSV
          </a>

          <button
            onClick={logout}
            className="
            bg-red-600
            hover:bg-red-700
            px-6
            py-3
            rounded-xl
            font-semibold
          "
          >
            Logout
          </button>
        </div>
      </div>

      {/* ANALYTICS CARDS */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        mb-10
      "
      >
        {/* TOTAL LEADS */}
        <div
          className="
          bg-[#111111]
          border
          border-[#D4AF37]/20
          rounded-2xl
          p-8
        "
        >
          <h2 className="text-xl mb-3">
            Total Leads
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

        {/* FILTERED */}
        <div
          className="
          bg-[#111111]
          border
          border-[#D4AF37]/20
          rounded-2xl
          p-8
        "
        >
          <h2 className="text-xl mb-3">
            Filtered Leads
          </h2>

          <p
            className="
            text-5xl
            text-[#D4AF37]
            font-bold
          "
          >
            {filteredLeads.length}
          </p>
        </div>

        {/* COLLECTIONS */}
        <div
          className="
          bg-[#111111]
          border
          border-[#D4AF37]/20
          rounded-2xl
          p-8
        "
        >
          <h2 className="text-xl mb-3">
            Collections
          </h2>

          <p
            className="
            text-5xl
            text-[#D4AF37]
            font-bold
          "
          >
            {
              collections.length -
              1
            }
          </p>
        </div>
      </div>

      {/* CHART */}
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
        <h2
          className="
          text-3xl
          heading-font
          mb-10
        "
        >
          Collection Analytics
        </h2>

        <div
          className="
          w-full
          h-[400px]
        "
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={
                  collectionData
                }
                dataKey="value"
                nameKey="name"
                outerRadius={140}
                label
              >
                {collectionData.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FILTERS */}
      <div
        className="
        flex
        flex-col
        lg:flex-row
        gap-6
        mb-10
      "
      >
        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="
          flex-1
          bg-[#111111]
          border
          border-[#D4AF37]/20
          rounded-xl
          p-4
          outline-none
          focus:border-[#D4AF37]
        "
        />

        {/* FILTER */}
        <select
          value={
            collectionFilter
          }
          onChange={(e) =>
            setCollectionFilter(
              e.target.value
            )
          }
          className="
          bg-[#111111]
          border
          border-[#D4AF37]/20
          rounded-xl
          p-4
          outline-none
          focus:border-[#D4AF37]
        "
        >
          {collections.map(
            (
              collection,
              index
            ) => (
              <option
                key={index}
                value={
                  collection
                }
              >
                {collection}
              </option>
            )
          )}
        </select>
      </div>

      {/* TABLE */}
      <div
        className="
        overflow-x-auto
        border
        border-[#D4AF37]/20
        rounded-2xl
      "
      >
        <table className="w-full">
          <thead
            className="
            bg-[#111111]
          "
          >
            <tr>
              <th className="p-5 text-left">
                Name
              </th>

              <th className="p-5 text-left">
                Phone
              </th>

              <th className="p-5 text-left">
                WhatsApp
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                Collection
              </th>

              <th className="p-5 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map(
              (lead: any) => (
                <tr
                  key={lead.id}
                  className="
                  border-t
                  border-[#D4AF37]/10
                  hover:bg-[#111111]
                "
                >
                  <td className="p-5">
                    {lead.name}
                  </td>

                  <td className="p-5">
                    {lead.phone}
                  </td>

                  <td className="p-5">
                    {
                      lead.whatsapp
                    }
                  </td>

                  <td className="p-5">
                    {lead.email}
                  </td>

                  <td
                    className="
                    p-5
                    text-[#D4AF37]
                  "
                  >
                    {
                      lead.collection
                    }
                  </td>

                  <td className="p-5">
                    <button
                      onClick={() =>
                        deleteLead(
                          lead.id
                        )
                      }
                      className="
                      bg-red-600
                      hover:bg-red-700
                      px-4
                      py-2
                      rounded-lg
                    "
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}