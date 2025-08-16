import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import React from "react";

function AppHeader() {
  const menuOptions = [
    {
      id: 1,
      name: "Home",
      path: "/",
    },
    {
      id: 2,
      name: "History",
      path: "/history",
    },
    {
      id: 3,
      name: "Pricing",
      path: "/pricing",
    },
    {
      id: 4,
      name: "Profile",
      path: "/profile",
    },
  ];

  return (
    <div className="flex items-center justify-between p-4 px-10 shadow md:px-20 lg:px-36">
      <Image src={"/logo.svg"} alt="logo" width={180} height={90} />
      <div className="hidden md:flex items-center gap-12">
        {menuOptions.map((option, index) => (
          <div className="" key={index}>
            <h2 className="hover:font-bold cursor-pointer transition-all">
              {option.name}
            </h2>
          </div>
        ))}
      </div>
      <UserButton />
    </div>
  );
}

export default AppHeader;
