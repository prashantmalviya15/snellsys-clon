import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import React from "react";
import { FaMobile } from "react-icons/fa6";

export default function Contact() {
  return (
    <div className="bg-[#a0d15f] py-12">
      <div className="flex justify-center">
        <div className="max-w-7xl w-full">
          <div>
            <div className=" border-gray-300 py-4 text-center">
              <h1 className="text-2xl uppercase">Contact Us</h1>
            </div>
            <div className="text-center">
              <h1 className="text-lg uppercase">
                WE’D LOVE TO HEAR FROM YOU, GET IN TOUCH WITH US!
              </h1>
              <p className="text-sm">
                Feel free to contact us in case of any queries. Please fill in
                the form and we will get back to you within 24 hours.
              </p>
            </div>
            <div className="mt-4 px-2">
              <Image
                src="/images/map.png"
                alt="map"
                width={1300}
                height={300}
                className="w-full h-auto "
              />
              <div className="bg-gray-600 p-4 space-y-3">
                <div className="flex items-center justify-between text-white">
                  <h1 className="text-xl">Let’gir s Get In Touch!</h1>
                  <div>
                    <div className="flex items-center ">
                      <p className="text-xs">info@snellsys.com</p>
                      <Mail size={14} />
                    </div>
                    <div className="flex items-center ">
                      <p className="text-xs">(+91)777-102-8881</p>
                      <FaMobile size={14} />
                    </div>
                    <div className="flex items-center ">
                      <p className="text-xs">(777) 491-1113</p>
                      <Phone size={14} />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    className="bg-gray-500 border-0 outline-0 rounded placeholder:px-3 h-8 w-full "
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    className="bg-gray-500 border-0 outline-0 rounded placeholder:px-3 h-8 w-full "
                    placeholder="Subject"
                  />

                  <input
                    type="email"
                    className="bg-gray-500 border-0 outline-0 rounded placeholder:px-3 h-8 w-full "
                    placeholder="Email"
                  />

                  <div className="row-span-2">
                    <textarea
                      className="bg-gray-500 border-0 outline-0 rounded px-3 py-2 w-full "
                      placeholder="Message"
                    />
                  </div>
                  <input
                    type="number"
                    className="bg-gray-500 border-0 outline-0 rounded placeholder:px-3 h-8 w-full "
                    placeholder="Mobile"
                  />
                  <div>
                    <button className="text-white px-5 py-2 text-xs rounded md:text-md font-bold bg-blue-500">
                      Submit Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
