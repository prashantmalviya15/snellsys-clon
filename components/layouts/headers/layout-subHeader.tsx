import Link from "next/link";
import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";

export default function LayoutHubHeader() {
  return (
    <div className="sm:flex justify-center  pb-1 hidden ">
      <div className="w-full max-w-7xl">
        <div className="flex justify-between px-2 ">
          <div>
            <h4>
              We are <span className="text-green-500 italic">hiring!</span>
            </h4>
          </div>
          <div className="flex items-center">
            <div className="border-l border-r flex justify-center items-center border-gray-600 w-8 h-6">
              <FaFacebookF className="text-gray-700  font-normal text-sm" />
            </div>
            <div className="border-r flex justify-center items-center border-gray-600 w-8 h-6">
              <FaTwitter className="text-gray-700  font-normal text-sm" />
            </div>
            <div className="border-r flex justify-center items-center border-gray-600 w-8 h-6">
              <FaGooglePlusG className="text-gray-700  font-normal text-sm" />
            </div>
            <div className=" flex justify-center items-center border-gray-600 w-8 h-6">
              <FaLinkedinIn className="text-gray-700  font-normal text-sm" />
            </div>
            <div className=" flex justify-center items-center border-gray-600 gap-2 bg-orange-500  py-1 px-2">
              <FaPhone className="text-white  font-normal text-sm" />
              <p className="text-sm font-semibold text-white">
                +91-88979435897
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
