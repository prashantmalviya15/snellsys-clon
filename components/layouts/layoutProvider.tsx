import React, { ReactNode } from "react";
import LayoutHeader from "./headers/layoutHeader";
import LayoutFooter from "./footers/layoutFooter";

interface LayoutProviderProps {
  children: ReactNode;
}

export default function LayoutProvider({ children }: LayoutProviderProps) {
  return (
    <div className="">
      <div className="w-full ">
       <div className=" w-full">
            <LayoutHeader />
          </div>
          <div className="min-h-[calc(100vh-281px)]">{children}</div>
            <LayoutFooter />
      </div>
    </div>
  );
}
