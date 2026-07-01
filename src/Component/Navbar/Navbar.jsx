import React from "react";
import { MdOutlineDashboard } from "react-icons/md";
import { AiOutlineBars } from "react-icons/ai";
import { HiOutlineDownload } from "react-icons/hi";

function Navbar() {
  return (
    <section className="bg-white w-full  overflow-x-hidden">
      <header className="w-full max-w-[1000px] mx-auto px-3">
        <div className="nav h-16 flex justify-between items-center shadow-sm shadow-white">
          <div className="left flex items-center gap-3">
            <div className="logo mx-2 sm:mx-4">
              <h1 className="font-bold text-lg sm:text-xl text-[#6552F7]">
                ExpenseAI
              </h1>
            </div>
            <div className="dashboard flex items-center gap-1 text-[#6552F7] font-semibold text-sm px-3 py-1 bg-[#EEF2FF] rounded-sm cursor-pointer">
              <MdOutlineDashboard />
              <button className="cursor-pointer">Dashboard</button>
            </div>
            <div className="expanses hidden sm:flex items-center gap-1 text-gray-500 text-md cursor-pointer">
              <AiOutlineBars />
              <button className="cursor-pointer">Expenses</button>
            </div>
          </div>

          <div className="right flex items-center">
            <div className="download flex items-center gap-1 cursor-pointer text-sm text-gray-500   px-3 py-2 rounded-md hover:bg-[#EEF2FF] hover:text-[#6552F7] ">
              <HiOutlineDownload />
              <button className="cursor-pointer">Export CSV</button>
            </div>
          </div>
        </div>
      </header>
    </section>
  );
}

export default Navbar;