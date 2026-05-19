"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import Navbar from "@/components/navbar/Navbar";

export default function CollectionsPage() {
  const [outfits, setOutfits] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  // FILTERS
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
        const matchesCategory =
          activeFilter === "All"
            ? true
            : outfit.collection ===
              activeFilter;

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
    <>
      {/* NAVBAR */}
      <Navbar />

      <main
        className="
          min-h-screen
          bg-black
          text-white
          pt-[140px]
          pb-20
          px-[5%]
          overflow-hidden
        "
      >

        {/* GOLD GLOW */}
        <div className="fixed top-[-200px] left-[-100px] w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="fixed bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

        {/* HEADER */}
        <div className="mb-20 text-center">

          <p
            className="
              text-[#D4AF37]
              tracking-[6px]
              uppercase
              text-sm
              mb-5
            "
          >
            SI MAKERS COLLECTIONS
          </p>

          <h1
            className="
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              leading-[1]
              mb-8
            "
          >
            Luxury Menswear
          </h1>

          <p
            className="
              text-gray-400
              max-w-4xl
              mx-auto
              text-lg
              leading-9
            "
          >
            Explore handcrafted premium
            menswear, wedding couture,
            luxury footwear, designer
            accessories, and elite fashion
            collections tailored for
            modern gentlemen.
          </p>

        </div>

        {/* SEARCH */}
        <div className="flex justify-center mb-10">

          <input
            type="text"
            placeholder="Search sherwani, loafers, belts, ties..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              lg:w-[850px]
              h-[60px]
              rounded-full
              bg-[#111111]
              border
              border-[#D4AF37]/20
              px-8
              text-white
              placeholder:text-gray-500
              outline-none
              focus:border-[#D4AF37]
              transition-all
              duration-300
            "
          />

        </div>

        {/* FILTERS */}
        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-4
            mb-20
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
                rounded-full
                border
                text-sm
                tracking-[1px]
                transition-all
                duration-300

                ${
                  activeFilter ===
                  filter
                    ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                    : "border-[#D4AF37]/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37]"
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
            Loading Luxury Collections...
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
              No luxury products found.
            </div>
          )}

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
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
                    group
                    relative
                    bg-[#0a0a0a]
                    border
                    border-[#D4AF37]/10
                    rounded-[30px]
                    overflow-hidden
                    hover:border-[#D4AF37]/40
                    duration-500
                    cursor-pointer
                    h-full
                    hover:-translate-y-4
                    hover:shadow-[0_0_70px_rgba(212,175,55,0.2)]
                  "
                >

                  {/* GOLD FRAME */}
                  <div className="absolute inset-0 rounded-[30px] border border-[#D4AF37]/10 pointer-events-none z-20" />

                  {/* IMAGE */}
                  <div
                    className="
                      relative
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
                        transition-all
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    {/* OVERLAY */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/20
                        to-transparent
                      "
                    />

                    {/* SHINE */}
                    <div
                      className="
                        absolute
                        top-0
                        left-[-120%]
                        w-[70%]
                        h-full
                        bg-gradient-to-r
                        from-transparent
                        via-white/10
                        to-transparent
                        skew-x-12
                        transition-all
                        duration-1000
                        group-hover:left-[140%]
                      "
                    />

                  </div>

                  {/* CONTENT */}
                  <div className="p-7">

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
                        text-2xl
                        font-bold
                        mb-4
                        group-hover:text-[#D4AF37]
                        transition-all
                        duration-500
                      "
                    >
                      {outfit.title}
                    </h2>

                    {/* DESCRIPTION */}
                    <p
                      className="
                        text-gray-400
                        leading-8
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
                        ₹{outfit.price}
                      </p>

                      <button
                        className="
                          border
                          border-[#D4AF37]/30
                          text-[#D4AF37]
                          px-5
                          py-3
                          rounded-full
                          font-semibold
                          hover:bg-[#D4AF37]
                          hover:text-black
                          duration-300
                        "
                      >
                        View
                      </button>

                    </div>

                  </div>

                </div>
              </Link>
            )
          )}

        </div>

      </main>
    </>
  );
}