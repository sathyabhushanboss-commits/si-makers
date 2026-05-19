"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "COLLECTIONS", path: "/collections" },
    { name: "STITCHING", path: "/stitching" },
    { name: "FABRICS", path: "/fabrics" },
    { name: "TRENDING", path: "/trending" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav
      className="
      w-full
      border-b
      border-[#D4AF37]/20
      bg-black/90
      backdrop-blur-md
      sticky
      top-0
      z-50
    "
    >
      {/* TOP BAR */}
      <div
        className="
        h-[90px]
        flex
        items-center
        justify-between
        px-[5%]
      "
      >
        {/* LOGO */}
        <Link href="/">
          <h1
            className="
            text-3xl
            text-[#D4AF37]
            heading-font
            tracking-[5px]
            cursor-pointer
          "
          >
            SI MAKERS
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <ul
          className="
          hidden
          lg:flex
          gap-8
          text-sm
          tracking-[2px]
        "
        >
          {menuItems.map((item) => (
            <Link
              href={item.path}
              key={item.name}
            >
              <li
                className="
                hover:text-[#D4AF37]
                duration-300
                cursor-pointer
              "
              >
                {item.name}
              </li>
            </Link>
          ))}
        </ul>

        {/* DESKTOP BUTTON */}
        <button
          className="
          hidden
          lg:block
          gold-button
          px-5
          py-3
          rounded-md
          font-semibold
        "
        >
          BOOK NOW
        </button>

        {/* MOBILE ICON */}
        <button
          onClick={() => setOpen(!open)}
          className="
          lg:hidden
          text-[#D4AF37]
        "
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div
          className="
          lg:hidden
          bg-black
          border-t
          border-[#D4AF37]/20
          px-[5%]
          pb-8
        "
        >
          <ul
            className="
            flex
            flex-col
            gap-6
            pt-6
            text-sm
            tracking-[2px]
          "
          >
            {menuItems.map((item) => (
              <Link
                href={item.path}
                key={item.name}
                onClick={() => setOpen(false)}
              >
                <li
                  className="
                  hover:text-[#D4AF37]
                  duration-300
                  cursor-pointer
                "
                >
                  {item.name}
                </li>
              </Link>
            ))}
          </ul>

          <button
            className="
            gold-button
            mt-8
            w-full
            py-4
            rounded-md
            font-semibold
          "
          >
            BOOK NOW
          </button>
        </div>
      )}
    </nav>
  );
}