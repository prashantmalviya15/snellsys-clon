import AboutCompany from "@/components/home/about-company";
import Banner from "@/components/home/banner";
import Contact from "@/components/home/contact";
import Porfolio from "@/components/home/porfolio";
import Service from "@/components/home/service";
import React from "react";

export default function Homepage() {
  return (
    <div>
      <Banner />
      <Service />
      <AboutCompany />
      <Porfolio />
      <Contact />
    </div>
  );
}
