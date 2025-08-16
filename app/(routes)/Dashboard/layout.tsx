import React from "react";
import AppHeader from "./_components/AppHeader";

const DashBoardlayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <AppHeader />
      <div className="px-10 md:px-20 lg:px-36 py-10">{children}</div>
    </div>
  );
};

export default DashBoardlayout;
