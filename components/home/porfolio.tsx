import Image from "next/image";
import React from "react";

export default function Porfolio() {
    const profolio = [
        {
            title:"Taas communications",
            img:"/images/1.jpeg"
        },
        {
            title:"Backbone Buildcon",
            img:"/images/1.jpeg"
        },
        {
            title:"Akash Colonisers",
            img:"/images/1.jpeg"
        },
        {
            title:"FALCON INDIA CAREERS",
            img:"/images/1.jpeg"
        },
        {
            title:"RATHORE SANGH, BHOPAL",
            img:"/images/1.jpeg"
        },
        {
            title:"UNISYS INFOMATICS",
            img:"/images/1.jpeg"
        },
    ]
  return (
    <div className="flex justify-center py-12">
      <div className="max-w-7xl w-full">
        <div>
          <div className="border-b border-gray-300 pt-4 pb-2 text-center">
            <h1 className="text-2xl uppercase">Portfolio</h1>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-5">
            {
                profolio.map((val,idx) => (
                    <div className="relative group overflow-hidden rounded" key={idx}>
              {/* Image */}
              <Image
                src={val.img}
                alt="portfolio"
                width={1300}
                height={300}
                className="w-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-orange-500/70 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <p className="text-white text-xl  uppercase">
                  {val.title}
                </p>
              </div>
            </div>
                ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
