"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "COLLECTIONS", href: "/collections" },
    { name: "STITCHING", href: "/stitching" },
    { name: "ACCESSORIES", href: "/fabrics" },
    { name: "TRENDING", href: "/trending" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <header className="w-full bg-black border-b border-[#D4AF37]/20 sticky top-0 z-50">
      <nav className="max-w-[1600px] mx-auto h-[90px] flex items-center justify-between px-4 lg:px-10">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-4">
          
          {/* LOGO IMAGE */}
          <div className="w-[55px] lg:w-[65px] shrink-0">
            <Image
              src="/logo.png"
              alt="SI Makers"
              width={65}
              height={65}
              priority
              className="w-full h-auto object-contain"
            />
          </div>

          {/* LOGO TEXT */}
          <div className="leading-none">
            <h1
              className="
                text-[#D4AF37]
                text-[26px]
                lg:text-[40px]
                font-semibold
                tracking-[6px]
              "
            >
              SI MAKERS
            </h1>

            <p
              className="
                text-[#D4AF37]
                text-[10px]
                lg:text-[14px]
                tracking-[8px]
                mt-2
              "
            >
              DESIGNERS FOR MENS
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <ul
          className="
            hidden
            lg:flex
            items-center
            gap-10
            text-white
            text-[13px]
            tracking-[2px]
            font-medium
          "
        >
          {navLinks.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="
                  relative
                  hover:text-[#D4AF37]
                  transition-all
                  duration-300

                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-[1px]
                  after:w-0
                  after:bg-[#D4AF37]
                  after:transition-all
                  after:duration-300

                  hover:after:w-full
                "
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* BOOK BUTTON */}
        <button
          className="
            hidden
            lg:flex
            items-center
            justify-center

            h-[48px]
            px-8

            rounded-full

            bg-[#D4AF37]
            text-black

            font-semibold
            text-sm
            tracking-[1px]

            hover:bg-[#E6C35C]
            hover:scale-105

            transition-all
            duration-300
          "
        >
          BOOK NOW
        </button>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden text-[#D4AF37]"
        >
          {mobileMenu ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div
          className="
            lg:hidden
            bg-black
            border-t
            border-[#D4AF37]/20
            px-6
            py-8
          "
        >
          <ul
            className="
              flex
              flex-col
              gap-6
              text-white
              tracking-[2px]
              text-sm
            "
          >
            {navLinks.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="
                    hover:text-[#D4AF37]
                    transition-all
                    duration-300
                  "
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* MOBILE BUTTON */}
          <button
            className="
              mt-8
              w-full
              h-[52px]

              rounded-full

              bg-[#D4AF37]
              text-black

              font-semibold
              tracking-[1px]

              hover:bg-[#E6C35C]

              transition-all
              duration-300
            "
          >
            BOOK NOW
          </button>
        </div>
      )}
    </header>
  );
}