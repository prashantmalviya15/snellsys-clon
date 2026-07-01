import Image from "next/image";
import React from "react";

const serviceData = [
  {
    title: "Web development & Designing",
    desc: "Opti Matrix is a one of the leading website development services. We are catering for performance and cost-effective solutions for our customers. We understand that the website is the trademark of every online business. Each of our projects is built after careful consideration of our dedicated developers and their expertise in website development services techniques.",
    img: "/images/web-design.svg",
  },
  {
    title: "UX & UI DESIGN",
    desc: "At Snellsys you find latest technologies in UX & UI design by which we will be able to give you the best successful solutions enhancing customer relations, increasing revenue opportunities and the creation of new competitive advantage for you.",
    img: "/images/ux-ui-design.svg",
  },
  {
    title: "MOBILE APPS DEVELOPMENT",
    desc: "We provide services to develop all kinds of apps including business apps for asset tracking, air ticket booking, GPRS road map, vendor apps, 3D games apps, social application apps etc. Our dedicated team will meet your needs with fast turnaround time in a cost effective manner. Widevision mobile apps developers are well-versed in all latest technologies to develop the mobile applications to your custom requirements.(iPhone/iPad, Android, Windows)",
    img: "/images/mobile-design.svg",
  },
  {
    title: "CUSTOM APPLICATION DEVELOPMENT",
    desc: "Custom application development is the matter of customization, it’s directly depends upon clients specific business requirement. Snellsys will directly introduce you with media rich domain experience and design. We are providing you new fresh design for every application or website. We do not use any template for designing a website. Platform of application Snellsys give you an excellent service including new technology platform, programming of application for specific requirement.",
    img: "/images/custom-design.svg",
  },
  {
    title: "Bulk SMS",
    desc: "Snellsys is Bulk SMS Service Provider offering SMS service at most affordable rates. And as leader in providing Bulk SMS Transactional, Promotional and Marketing SMS services in India we ensure you get upto 100% assured delivery of messages.",
    img: "/images/bulk-sms.svg",
  },
  {
    title: "Domain Registration & Web Hosting",
    desc: "Snellsys a cost effective Domain Name Regisration Company, provides Top Level Domains like .com, .org, .net at very low cost. Now Indian domains like .in, .co.in are very much popular in India. Web hosting is used for online website, portal and software like inventory management, billing system etc. Our all packages are designed as per customer requirement.",
    img: "/images/domain-hosting.svg",
  },
];
export default function Service() {
  return (
    <div className="flex justify-center py-12">
      <div className="max-w-7xl w-full">
        <div>
          <div className="border-b border-gray-300 pt-4 pb-2 text-center">
            <h1 className="text-2xl uppercase">Our Core Services</h1>
          </div>
          <div className="text-center py-1">
            <h4 className="text-md text-black">
              We offer custom web & mobile application developments That
              Delivers next generation Apps.
            </h4>
            <p className="text-sm text-gray-800 pt-2 sm:px-0" px-2>
              Experience one-stop-shop. We deliver Custom and Enterprise
              web/mobile solution across multiple platforms. We craft stunning
              applications by combining strategy, design, development, testing
              and deployment capabilities. As we are ethically committed to
              quality, so will aim to provide services with remarkable results.
              At present we lead the web and mobile application market providing
              quality at affordable cost with on-time delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3 mt-3 px-2">
            {serviceData.map((val, idx) => (
              <div
                className={`flex flex-col items-center gap-3 sm:py-8 sm:px-3 px-2 py-6  md:px-6 md:py-12 rounded ${idx === 0 ? "bg-[#085268] " : idx === 1 ? "bg-[#a0d15f] " : idx === 2 ? "bg-[#e26822] " : idx === 3 ? "bg-[#79cedd] " : idx === 4 ? "bg-[#42c7f0]" : "bg-gray-600 "}`}
                key={idx}
              >
                <Image
                  src={val.img}
                  width={300}
                  height={300}
                  className="md:w-20 w-10 sm:h-20 h-10"
                  alt=""
                />
                <h1 className="md:text-xl sm:text-md text-sm text-white">{val.title}</h1>
                <p className="md:text-sm sm:text-xs text-[10px] text-white text-center">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
