const reviews = [
  {
    name: "Rahul Sharma",
    role: "Luxury Groom Client",
    review:
      "Outstanding premium stitching and luxury finishing. SI MAKERS exceeded my expectations completely.",
  },
  {
    name: "Arjun Mehta",
    role: "Wedding Collection Client",
    review:
      "The fabric quality and customization were truly world class. Highly recommended for elite menswear.",
  },
  {
    name: "Karan Verma",
    role: "Premium Fashion Client",
    review:
      "Professional tailoring, exclusive fabrics and perfect fitting. Loved every detail of the outfit.",
  },
];

export default function Reviews() {
  return (
    <section
      className="
      section-padding
      bg-[#111111]
    "
    >
      <div className="container-custom">
        {/* HEADING */}
        <div className="text-center mb-16">
          <p
            className="
            gold-text
            tracking-[4px]
            mb-4
          "
          >
            CLIENT REVIEWS
          </p>

          <h2
            className="
            heading-font
            text-4xl
            md:text-5xl
            font-bold
          "
          >
            Clients Love Our Outfits
          </h2>
        </div>

        {/* GRID */}
        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-8
        "
        >
          {reviews.map((item, index) => (
            <div
              key={index}
              className="
              bg-black
              border
              border-[#D4AF37]/20
              rounded-2xl
              p-8
              hover:border-[#D4AF37]
              duration-300
            "
            >
              {/* STARS */}
              <div className="flex gap-1 mb-6">
                {"★★★★★".split("").map((star, i) => (
                  <span
                    key={i}
                    className="
                    text-[#D4AF37]
                    text-xl
                  "
                  >
                    {star}
                  </span>
                ))}
              </div>

              {/* REVIEW */}
              <p
                className="
                text-gray-300
                leading-8
                mb-8
              "
              >
                "{item.review}"
              </p>

              {/* CLIENT */}
              <div>
                <h3
                  className="
                  text-xl
                  font-semibold
                  mb-2
                "
                >
                  {item.name}
                </h3>

                <p className="gold-text text-sm">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}