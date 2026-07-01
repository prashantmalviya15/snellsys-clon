'use client'

import React, { useState } from "react";
import LayoutHubHeader from "./layout-subHeader";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function LayoutHeader() {
  const router = useRouter()

  const navMenu = [
    {
      label: "About",
      link: "/about",
    },
    {
      label: "Services",
      link: "/services",
    },
    {
      label: "Portfolio",
      link: "/portfolio",
    },
    {
      label: "Contact",
      link: "/contact",
    },
  ];
    const [open, setOpen] = useState(false);
    const [active,setactive] = useState("")
    const pathName = usePathname()
    
  return (
    <div>
      <LayoutHubHeader />
      <div className="flex justify-center  border-b border-gray-300 border-t">
        <div className="w-full max-w-7xl">
          <div className="flex justify-between items-center px-4 py-2 sm:py-0">
            <div className="" onClick={() => router.push("/")}>
              <Image
                src="/images/logo.svg"
                alt=""
                width={300}
                height={300}
                className="md:w-60 md:h-20 w-40 object-contain"
              />
            </div>
            <div>
              <ul className="hidden md:flex items-center gap-5">
                {navMenu.map((val, idx) => (
                  <li key={idx}>
                    <Link
                      href={val.link}
                      className="font-light text-gray-800 hover:bg-gray-600 hover:text-white text-lg px-3 py-2 rounded-lg"
                    >
                      {val.label}
                    </Link>
                  </li>
                ))}
              </ul>
               <button
              className="md:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu size={28} />
            </button>
            </div>
            
          </div>
        </div>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col gap-4 px-6">
          {navMenu.map((val, idx) => (
            <li key={idx}>
              <Link
                href={val.link}
                onClick={() => setOpen(false)}
                className="font-light text-gray-800 hover:bg-gray-600 hover:text-white text-lg px-3 py-2 rounded-lg"
              >
                {val.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
