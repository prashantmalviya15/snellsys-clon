'use client'

import { Eye, Factory, Users } from "lucide-react";
import { FaMapSigns } from "react-icons/fa";
import React from "react";
import { useRouter } from "next/navigation";

export default function AboutCompany() {
  const router = useRouter()
  return (
    <div className="bg-[#085268]  py-12 px-4">
      <div className="flex justify-center">
        <div className="max-w-7xl w-full">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
            <div className="space-y-2">
              <h1 className="md:text-md text-xs text-white">
                ABOUT OUR COMPANY
              </h1>
              <div className="text-white text-sm space-y-5">
                <p className="sm:text-sm text-xs">
                  We are a PRODUCT based IT startup company dedicated for
                  yourself to inside various solutions needs Our game plan was
                  simple – to deliver excellence. We are IT solution provider
                  too. Our drive is in the famed words of Sir Jamie Paolinetti :
                </p>
                <p className="sm:text-sm text-xs">
                  We are highly confident in the power of simplicity. We build
                  products that simplify the process of turning to everyday
                  workflow and business. We first understand our customers need
                  and provide effective solutions and support to achieve the
                  better output from the designed information system with good
                  Cost of that solution.
                </p>
              </div>
              <button className="text-white px-5 rounded py-2 text-xs md:text-md font-bold bg-blue-500" onClick={() => router.push("/about")}>
                Know More
              </button>
            </div>
            <div className="space-y-2">
              <h1 className="md:text-md text-xs text-white">
                REASON TO CHOOSE
              </h1>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <Users size={50} className="text-white w-50 " />
                  <div className="text-white">
                    <h4 className="sm:text-sm text-xs">
                      Experts Designers & Developers
                    </h4>
                    <p className="sm:text-sm font-medium text-xs">
                      We are a group of experienced designers. We set new
                      standards in user experience & make the future happen.
                      “Experts at desk, with technology at its best “. Our
                      expert developers are wholly obsessed in developing
                      versatile products using latest development platforms.
                    </p>
                  </div>
                </div>
              </div>
              <div> 
                <div className="flex items-center gap-1">
                  <Factory size={50} className="text-white w-35 " />
                  <div className="text-white">
                    <h4 className="sm:text-sm text-xs">Competitive Pricing</h4>
                    <p className="sm:text-sm font-medium text-xs">
                      Pay for what you use”. Snellsys’s pricing is based upon
                      the resources you use. Explore flexible purchase options,
                      choose your preference and dive into our add-ons. Same
                      price worldwide.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <Eye size={50} className="text-white w-25 " />
                  <div className="text-white">
                    <h4 className="sm:text-sm text-xs">24/7 Support</h4>
                    <p className="sm:text-sm font-medium text-xs">
                      Helping you to get most out of Snellsys”. Quick answers to
                      all your queries from right team of experts. speak to our
                      representative.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <FaMapSigns size={50} className="text-white w-30 " />
                  <div className="text-white">
                    <h4 className="sm:text-sm text-xs">Flexible hiring</h4>
                    <p className="sm:text-sm font-medium text-xs">
                      Lets create your growth strategy together”. Our adaptable,
                      confident and professional Savvy’s will amuse you with
                      their potential either working on-site or off-site.
                    </p>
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
