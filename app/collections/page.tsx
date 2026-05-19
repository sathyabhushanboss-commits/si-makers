"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

export default function CollectionsPage() {
  const [outfits, setOutfits] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  // LUXURY FILTERS
  const filters = [
    "All",
    "Sherwani",
    "Indo Western",
    "Tuxedo",
    "Wedding Suit",
    "Reception Wear",
    "Blazer",
    "Three Piece Suit",
    "Kurta Set",
    "Designer Shirt",
    "Waistcoat",
    "Jodhpuri Suit",
    "Bandhgala",
    "Loafer Shoes",
    "Leather Belt",
    "Luxury Tie",
    "Pocket Square",
    "Wedding Accessories",
  ];

  // FETCH OUTFITS
  const fetchOutfits =
    async () => {
      try {
        const res = await fetch(
          "/api/admin/outfits"
        );

        const data =
          await res.json();

        setOutfits(
          data.data || []
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchOutfits();
  }, []);

  // FILTER + SEARCH
  const filteredOutfits =
    outfits.filter(
      (outfit: any) => {
        // CATEGORY FILTER
        const matchesCategory =
          activeFilter === "All"
            ? true
            : outfit.collection ===
              activeFilter;

        // SEARCH FILTER
        const matchesSearch =
          outfit.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          outfit.collection
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          outfit.description
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        return (
          matchesCategory &&
          matchesSearch
        );
      }
    );

  return (
    <main
      className="
      min-h-screen
      bg-black
      text-white
      px-[5%]
      py-20
    "
    >
      {/* HEADER */}
      <div className="mb-20">
        <p
          className="
          text-[#D4AF37]
          tracking-[4px]
          mb-4
        "
        >
          SI MAKERS COLLECTIONS
        </p>

        <h1
          className="
          text-5xl
          lg:text-7xl
          heading-font
          font-bold
          mb-6
        "
        >
          Luxury Menswear
        </h1>

        <p
          className="
          text-gray-400
          max-w-2xl
          text-lg
        "
        >
          Explore handcrafted
          premium menswear,
          wedding couture,
          luxury footwear,
          designer accessories,
          and elite fashion
          collections tailored
          for modern gentlemen.
        </p>
      </div>

      {/* SEARCH */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="Search sherwani, loafers, belts, ties..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
          w-full
          lg:w-[500px]
          p-4
          rounded-2xl
          bg-[#111111]
          border
          border-[#D4AF37]/20
          outline-none
          focus:border-[#D4AF37]
        "
        />
      </div>

      {/* FILTERS */}
      <div
        className="
        flex
        gap-4
        flex-wrap
        mb-16
      "
      >
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() =>
              setActiveFilter(filter)
            }
            className={`
              px-6
              py-3
              rounded-xl
              border
              duration-300
              text-sm
              tracking-[1px]
              ${
                activeFilter ===
                filter
                  ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                  : "border-[#D4AF37]/20 text-white hover:border-[#D4AF37]"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* LOADING */}
      {loading && (
        <div
          className="
          text-center
          text-2xl
          text-[#D4AF37]
        "
        >
          Loading Luxury
          Collections...
        </div>
      )}

      {/* EMPTY */}
      {!loading &&
        filteredOutfits.length ===
          0 && (
          <div
            className="
            text-center
            text-2xl
            text-gray-400
          "
          >
            No luxury products
            found.
          </div>
        )}

      {/* COLLECTION GRID */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-10
      "
      >
        {filteredOutfits.map(
          (outfit: any) => (
            <Link
              href={`/collections/${outfit.id}`}
              key={outfit.id}
            >
              <div
                className="
                bg-[#111111]
                border
                border-[#D4AF37]/10
                rounded-3xl
                overflow-hidden
                hover:border-[#D4AF37]/40
                duration-300
                cursor-pointer
                h-full
              "
              >
                {/* IMAGE */}
                <div
                  className="
                  h-[500px]
                  overflow-hidden
                "
                >
                  <img
                    src={
                      outfit.imageUrl
                    }
                    alt={
                      outfit.title
                    }
                    className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    duration-500
                  "
                  />
                </div>

                {/* CONTENT */}
                <div className="p-8">
                  {/* COLLECTION */}
                  <p
                    className="
                    text-[#D4AF37]
                    tracking-[3px]
                    text-sm
                    mb-4
                  "
                  >
                    {
                      outfit.collection
                    }
                  </p>

                  {/* TITLE */}
                  <h2
                    className="
                    text-3xl
                    heading-font
                    font-bold
                    mb-4
                  "
                  >
                    {outfit.title}
                  </h2>

                  {/* DESCRIPTION */}
                  <p
                    className="
                    text-gray-400
                    leading-relaxed
                    mb-6
                    line-clamp-3
                  "
                  >
                    {
                      outfit.description
                    }
                  </p>

                  {/* PRICE */}
                  <div
                    className="
                    flex
                    items-center
                    justify-between
                  "
                  >
                    <p
                      className="
                      text-2xl
                      font-bold
                      text-[#D4AF37]
                    "
                    >
                      ₹
                      {outfit.price}
                    </p>

                    <button
                      className="
                      bg-[#D4AF37]
                      text-black
                      px-5
                      py-3
                      rounded-xl
                      font-semibold
                      hover:opacity-90
                    "
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          )
        )}
      </div>
    </main>
  );
}