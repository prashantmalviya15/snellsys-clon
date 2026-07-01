import Image from "next/image";
import React from "react";

export default function Aboutpage() {
  return (
    <div className="py-12 flex justify-center">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 space-y-3 px-2">
            <h1 className="text-2xl uppercase">ABOUT US</h1>
            <div>
              <p className="text-sm">
                We are a PRODUCT based IT startup company dedicated for yourself
                to inside various solutions needs Our game plan was simple – to
                deliver excellence. We are IT solution provider too. Our drive
                is in the famed words of Sir Jamie Paolinetti : “Limitations
                live only in our minds. But if we use our imaginations, our
                possibilities become limitless.”
              </p>
              <p className="text-sm">
                We are highly confident in the power of simplicity. We build
                products that simplify the process of turning to everyday
                workflow and business. We first understand our customers need
                and provide effective solutions and support to achieve the
                better output from the designed information system with good
                Cost of that solution.
              </p>
              <p className="text-sm">
                Our team is young and dynamic. Our dedicated professionals have
                always delivered on time. We are always up to date with the
                latest the world has to offer and have developed solutions on
                varied platforms like mobile, web, desktop and cloud. Being firm
                believers of karma, we deliver what we promises.
              </p>
            </div>
            <div className="grid md:grid-cols-2 col-span-1 gap-3">
              <div className="space-y-2">
                <div className=" flex">
                    <h4 className="text-md bg-[#16ace7] text-white px-2">Mission</h4>
                </div>
                <p className="text-sm">
                  Implementing all possible ideas which can help in driving this
                  world easier and faster in the right direction. and
                  exponentially grow of our company in the areas of IT having
                  local and global presence and fulfill the needs of the client
                  satisfaction.
                </p>
              </div>
              <div className="space-y-2">
                <div className=" flex">
                    <h4 className="text-md bg-orange-400 text-white px-2">Vision</h4>
                </div>
                
                <p className="text-sm">
                  Not impressed with good ideas but rather looking for that one better idea which solves a big problem and do more transperancy to this world.
                </p>
              </div>
            </div>
            <p className="text-sm">
                We are work with you to transform your high level “ideas” into full working sites. We distinguish ourselves from others by providing you with:
            </p>
            <div>
                <p className="text-sm">Cost competitiveness,</p>
                <p className="text-sm">Aggressive turnaround</p>
                <p className="text-sm">High quality design and development services</p>
                <p className="text-sm">Extremely cost efficient site maintenance and upgrade support</p>
            </div>
          </div>
          <div className="hidden md:block">
            <Image
              src="/images/about-us.jpg"
              alt=""
              width={1200}
              height={300}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
