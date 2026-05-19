import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function OutfitDetailsPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  // NEXT 16 FIX
  const { id } = await params;

  // GET CURRENT OUTFIT
  const outfit =
    await prisma.outfit.findUnique({
      where: {
        id: id,
      },
    });

  // NOT FOUND
  if (!outfit) {
    return (
      <main
        className="
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
      "
      >
        <h1 className="text-4xl">
          Outfit not found
        </h1>
      </main>
    );
  }

  // RELATED PRODUCTS
  const relatedOutfits =
    await prisma.outfit.findMany({
      where: {
        collection:
          outfit.collection,
        NOT: {
          id: outfit.id,
        },
      },
      take: 3,
    });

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
      {/* BACK BUTTON */}
      <Link
        href="/collections"
        className="
        text-[#D4AF37]
        mb-10
        inline-block
      "
      >
        ← Back to Collections
      </Link>

      {/* MAIN GRID */}
      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-16
      "
      >
        {/* IMAGE */}
        <div>
          <img
            src={outfit.imageUrl}
            alt={outfit.title}
            className="
            w-full
            rounded-3xl
            border
            border-[#D4AF37]/20
          "
          />
        </div>

        {/* CONTENT */}
        <div>
          {/* COLLECTION */}
          <p
            className="
            text-[#D4AF37]
            tracking-[4px]
            mb-4
          "
          >
            {outfit.collection}
          </p>

          {/* TITLE */}
          <h1
            className="
            text-5xl
            lg:text-7xl
            heading-font
            font-bold
            mb-8
          "
          >
            {outfit.title}
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
            text-gray-400
            text-lg
            leading-relaxed
            mb-10
          "
          >
            {outfit.description}
          </p>

          {/* PRICE */}
          <div
            className="
            text-4xl
            text-[#D4AF37]
            font-bold
            mb-10
          "
          >
            ₹{outfit.price}
          </div>

          {/* BUTTONS */}
          <div
            className="
            flex
            gap-6
            flex-wrap
          "
          >
            {/* BOOK CONSULTATION */}
            <Link href="/contact">
              <button
                className="
                bg-[#D4AF37]
                text-black
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:opacity-90
              "
              >
                Book Consultation
              </button>
            </Link>

            {/* WHATSAPP */}
            <a
              href={`https://wa.me/919972098021?text=Hello SI MAKERS, I am interested in ${outfit.title}`}
              target="_blank"
            >
              <button
                className="
                border
                border-[#D4AF37]
                text-[#D4AF37]
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:bg-[#D4AF37]
                hover:text-black
                duration-300
              "
              >
                WhatsApp Enquiry
              </button>
            </a>
          </div>

          {/* FEATURES */}
          <div
            className="
            mt-16
            grid
            grid-cols-2
            gap-6
          "
          >
            <div
              className="
              bg-[#111111]
              p-6
              rounded-2xl
            "
            >
              <h3
                className="
                text-[#D4AF37]
                mb-2
              "
              >
                Premium Fabric
              </h3>

              <p className="text-gray-400">
                Luxury imported
                materials
              </p>
            </div>

            <div
              className="
              bg-[#111111]
              p-6
              rounded-2xl
            "
            >
              <h3
                className="
                text-[#D4AF37]
                mb-2
              "
              >
                Custom Stitching
              </h3>

              <p className="text-gray-400">
                Tailored perfectly
              </p>
            </div>

            <div
              className="
              bg-[#111111]
              p-6
              rounded-2xl
            "
            >
              <h3
                className="
                text-[#D4AF37]
                mb-2
              "
              >
                Limited Edition
              </h3>

              <p className="text-gray-400">
                Exclusive collection
              </p>
            </div>

            <div
              className="
              bg-[#111111]
              p-6
              rounded-2xl
            "
            >
              <h3
                className="
                text-[#D4AF37]
                mb-2
              "
              >
                Luxury Finish
              </h3>

              <p className="text-gray-400">
                Premium craftsmanship
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedOutfits.length >
        0 && (
        <section className="mt-32">
          <div className="mb-16">
            <p
              className="
              text-[#D4AF37]
              tracking-[4px]
              mb-4
            "
            >
              MORE COLLECTIONS
            </p>

            <h2
              className="
              text-5xl
              heading-font
              font-bold
            "
            >
              Related Luxury
              Outfits
            </h2>
          </div>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-10
          "
          >
            {relatedOutfits.map(
              (item: {
                id: string;
                title: string;
                imageUrl: string;
                price: string;
                collection: string;
              }) => (
                <Link
                  href={`/collections/${item.id}`}
                  key={item.id}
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
                  "
                  >
                    {/* IMAGE */}
                    <div
                      className="
                      h-[400px]
                      overflow-hidden
                    "
                    >
                      <img
                        src={
                          item.imageUrl
                        }
                        alt={
                          item.title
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
                    <div className="p-6">
                      <p
                        className="
                        text-[#D4AF37]
                        text-sm
                        tracking-[3px]
                        mb-3
                      "
                      >
                        {
                          item.collection
                        }
                      </p>

                      <h3
                        className="
                        text-2xl
                        heading-font
                        font-bold
                        mb-4
                      "
                      >
                        {item.title}
                      </h3>

                      <div
                        className="
                        flex
                        items-center
                        justify-between
                      "
                      >
                        <p
                          className="
                          text-xl
                          text-[#D4AF37]
                          font-bold
                        "
                        >
                          ₹
                          {
                            item.price
                          }
                        </p>

                        <button
                          className="
                          bg-[#D4AF37]
                          text-black
                          px-4
                          py-2
                          rounded-xl
                          font-semibold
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
        </section>
      )}
    </main>
  );
}