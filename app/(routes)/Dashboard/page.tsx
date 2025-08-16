import { Button } from "@/components/ui/button";
import React from "react";
import HistoryList from "./_components/HistoryList";
import DoctorsAgentList from "./_components/DoctorsAgentList";
import AddNewDialogSession from "./_components/AddNewDialogSession";

const DashBoard = () => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-2xl">My Dashboard</h2>
        {/* <Button> + Consult With Doctor</Button> */}
        <AddNewDialogSession name="+ Consult With Doctor" />
      </div>
      <HistoryList />
      <DoctorsAgentList />
    </div>
  );
};

export default DashBoard;
