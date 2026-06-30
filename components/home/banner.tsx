import Image from "next/image";
import React from "react";

export default function Banner() {
  return (
    <div className="relative">
      <Image
        src="/images/banner.png"
        width={1300}
        height={300}
        alt="Banner"
        className="w-full object-contain"
      />

      {/* Centered Content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col gap-2 items-center text-center px-4">
          <h1 className="lg:text-7xl md:text-4xl sm:text-xl text-sm font-bold">
            We Will Show you the way to{" "}
            <span className="text-blue-600">success!</span>
          </h1>

          <p className="text-md text-gray-500">
            Give us a chance and we will prove our efficiency!
          </p>

          <button className="bg-blue-600 text-sm md:text-xl px-4 py-1 md:px-8 md:py-4 rounded text-white">
            Find out more
          </button>
        </div>
      </div>
    </div>
  );
}
