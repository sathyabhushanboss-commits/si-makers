"use client";

import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
      relative
      overflow-hidden

      bg-gradient-to-br
      from-[#D4AF37]
      via-[#C89B3C]
      to-[#B76E79]

      pt-20
      pb-10
      px-[6%]
    "
    >
      {/* GLASS OVERLAY */}
      <div
        className="
        absolute
        inset-0
        bg-white/5
        backdrop-blur-[120px]
      "
      />

      {/* GOLD GLOW */}
      <div
        className="
        absolute
        top-[-200px]
        left-[-100px]
        w-[500px]
        h-[500px]
        bg-[#FFD700]/20
        blur-[150px]
        rounded-full
      "
      />

      {/* MAIN CONTENT */}
      <div
        className="
        relative
        z-10

        max-w-7xl
        mx-auto

        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4

        gap-x-28
        gap-y-16

        items-start
        text-center

        py-10
      "
      >
        {/* BRAND */}
        <div
          className="
          flex
          flex-col
          items-center
          justify-start
          min-h-[260px]
        "
        >
          <h2
            className="
            text-5xl
            font-bold
            text-black
            leading-none
            mb-5
            heading-font
          "
          >
            SI MAKERS
          </h2>

          <p
            className="
            text-black/80
            text-lg
            leading-9
            max-w-[300px]
          "
          >
            Premium luxury menswear
            crafted with elegance,
            royal tailoring and
            timeless fashion
            experiences.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div
          className="
          flex
          flex-col
          items-center
          justify-start
          min-h-[260px]
        "
        >
          <h3
            className="
            text-3xl
            font-bold
            text-black
            mb-8
          "
          >
            Quick Links
          </h3>

          <ul
            className="
            space-y-5
            text-black/80
            text-xl
            font-semibold
          "
          >
            <li>
              <Link
                href="/"
                className="
                hover:text-black
                hover:scale-105
                duration-300
                inline-block
              "
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/collections"
                className="
                hover:text-black
                hover:scale-105
                duration-300
                inline-block
              "
              >
                Collections
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                className="
                hover:text-black
                hover:scale-105
                duration-300
                inline-block
              "
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="
                hover:text-black
                hover:scale-105
                duration-300
                inline-block
              "
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div
          className="
          flex
          flex-col
          items-center
          justify-start
          min-h-[260px]
        "
        >
          <h3
            className="
            text-3xl
            font-bold
            text-black
            mb-8
          "
          >
            Contact
          </h3>

          <div className="space-y-6">
            {/* PHONE */}
            <div
              className="
              flex
              items-center
              gap-4
            "
            >
              <div
                className="
                w-14
                h-14
                rounded-full
                bg-black
                text-[#D4AF37]

                flex
                items-center
                justify-center

                shadow-lg
              "
              >
                <Phone size={22} />
              </div>

              <span
                className="
                text-black
                text-lg
                font-semibold
              "
              >
                +91 9876543210
              </span>
            </div>

            {/* EMAIL */}
            <div
              className="
              flex
              items-center
              gap-4
            "
            >
              <div
                className="
                w-14
                h-14
                rounded-full
                bg-black
                text-[#D4AF37]

                flex
                items-center
                justify-center

                shadow-lg
              "
              >
                <Mail size={22} />
              </div>

              <span
                className="
                text-black
                text-lg
                font-semibold
              "
              >
                info@simakers.com
              </span>
            </div>

            {/* LOCATION */}
            <div
              className="
              flex
              items-center
              gap-4
            "
            >
              <div
                className="
                w-14
                h-14
                rounded-full
                bg-black
                text-[#D4AF37]

                flex
                items-center
                justify-center

                shadow-lg
              "
              >
                <MapPin size={22} />
              </div>

              <span
                className="
                text-black
                text-lg
                font-semibold
                max-w-[220px]
              "
              >
                Luxury Fashion Studio
              </span>
            </div>
          </div>
        </div>

        {/* SOCIAL */}
        <div
          className="
          flex
          flex-col
          items-center
          justify-start
          min-h-[260px]
        "
        >
          <h3
            className="
            text-3xl
            font-bold
            text-black
            mb-8
          "
          >
            Follow Us
          </h3>

          <div
            className="
            flex
            items-center
            justify-center
            gap-5
          "
          >
            {/* INSTAGRAM */}
            <a
              href="https://instagram.com"
              target="_blank"
              className="
              w-16
              h-16
              rounded-full

              bg-gradient-to-br
              from-[#F9CE34]
              via-[#EE2A7B]
              to-[#6228D7]

              flex
              items-center
              justify-center

              text-white

              shadow-lg

              hover:scale-110
              duration-300
            "
            >
              <FaInstagram size={28} />
            </a>

            {/* FACEBOOK */}
            <a
              href="https://facebook.com"
              target="_blank"
              className="
              w-16
              h-16
              rounded-full

              bg-[#1877F2]

              flex
              items-center
              justify-center

              text-white

              shadow-lg

              hover:scale-110
              duration-300
            "
            >
              <FaFacebookF size={26} />
            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="
              w-16
              h-16
              rounded-full

              bg-[#25D366]

              flex
              items-center
              justify-center

              text-white

              shadow-lg

              hover:scale-110
              duration-300
            "
            >
              <FaWhatsapp size={28} />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div
        className="
        relative
        z-10

        border-t
        border-black/10

        mt-20
        pt-6

        text-center
        space-y-2
      "
      >
        <p
          className="
          text-black/70
          text-sm
          font-semibold
        "
        >
          © 2025 SI MAKERS — All Rights
          Reserved
        </p>

        <p
          className="
          text-black/60
          text-xs
          tracking-wide
        "
        >
          Designed, Developed &
          Maintained by
          <span className="font-bold text-black">
            {" "}
            SathyaEnterprises
          </span>
        </p>
      </div>
    </footer>
  );
}