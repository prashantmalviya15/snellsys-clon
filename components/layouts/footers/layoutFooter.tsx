import Image from "next/image";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import React from "react";

export default function LayoutFooter() {
  const navMenu = [
    {
      label: "Home",
      link: "/",
    },
    {
      label: "About",
      link: "/about",
    },
    {
      label: "Service",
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
    {
      label: "Payment",
      link: "/",
    },
    {
      label: "Privacy Policy",
      link: "/privacy-policy",
    },
    {
      label: "Terms of Services",
      link: "/term-conditions",
    },
    {
      label: "Refund",
      link: "/refund",
    },
  ];
  const last = navMenu.length - 1;
  return (
    <div className="space-y-3 pt-8">
      <div className=" flex items-center flex-col gap-3">
        <div className="">
          <Image
            src="/images/logo.svg"
            alt=""
            width={300}
            height={300}
            className="w-30 h-10 object-contain"
          />
        </div>
        <div className="flex flex-wrap ">
          {navMenu.map((val, idx) => (
            <Link
              href={val.link}
              className={`text-md px-2 ${idx === last ? "" : "border-r"}`}
              key={idx}
            >
              {val.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-5 pb-2">
           <Link href="https://www.facebook.com/snellsys" target="_blank" className="bg-gray-300  p-2 rounded-full ">
              <FaFacebookF className="text-gray-700  font-normal text-sm" />
            </Link>
             <Link href="https://twitter.com/snellsys" target="_blank"  className="bg-gray-300  p-2 rounded-full ">
              <FaTwitter className="text-gray-700  font-normal text-sm" />
            </Link>
            <Link href="https://plus.google.com/+Snellsys" target="_blank"  className="bg-gray-300  p-2 rounded-full ">
              <FaGooglePlusG className="text-gray-700  font-normal text-sm" />
            </Link>
            <Link href="https://www.linkedin.com/company/snellsys" target="_blank" className="bg-gray-300  p-2 rounded-full ">
              <FaLinkedinIn className="text-gray-700  font-normal text-sm" />
            </Link>
         
          {/* <div className="bg-gray-300  p-2 rounded-full ">
          
          </div>
          <div className="bg-gray-300  p-2 rounded-full ">
            <FaGooglePlusG size={15} />
          </div>
          <div className="bg-gray-300  p-2 rounded-full ">
            <FaLinkedinIn size={15} />
          </div> */}
        </div>
        
      </div>
       <div className="bg-gray-800 py-2 ">

        <div className="text-center">
            <h4 className="text-xs sm:text-sm text-white">2015-2023 SNELLSYS <span className="text-sm">All Right Reserved.snellsys.com</span></h4>
        </div>
      </div>
     
    </div>
  );
}
