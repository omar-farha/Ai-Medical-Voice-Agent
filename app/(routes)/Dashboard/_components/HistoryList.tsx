"use client";
import Image from "next/image";
import React, { useState } from "react";
import AddNewDialogSession from "./AddNewDialogSession";

function HistoryList() {
  const [historyList, setHistoryList] = useState([]);
  return (
    <div className="mt-10">
      {historyList.length == 0 ? (
        <div className="flex items-center flex-col  justify-center p-7 border-3 border-dashed rounded-2xl ">
          <Image
            src={"/medical-assistance.png"}
            alt=""
            width={150}
            height={150}
          />
          <h2 className="font-bold text-xl mt-4">No Recent Consult</h2>
          <p>It looks like you haven't consulted with any doctors yet.</p>
          <div className="mt-4">
            <AddNewDialogSession name="+  Start a Consultaion" />
          </div>
        </div>
      ) : (
        <div className="">List</div>
      )}
    </div>
  );
}

export default HistoryList;
