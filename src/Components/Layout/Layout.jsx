import { useState } from "react";
import { Outlet } from "react-router-dom";
import AsideBar from "../AsideBar/AsideBar";
import Footer from "../Footer/Footer";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen relative bg-main">
        <div
          className={`
            fixed top-0 left-0 h-screen w-64 bg-[#F9FAFB] z-40
            transform transition-transform duration-300
            ${open ? "translate-x-0" : "-translate-x-full"}
            sm:translate-x-0
          `}
        >
          <AsideBar />
        </div>
 
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 sm:hidden"
          />
        )}
 
        <div className="flex flex-col ml-0 sm:ml-64 pt-11 px-7" >
          <button
            onClick={() => setOpen(true)}
            className="sm:hidden -mt-6 mb-6 w-fit bg-[#F29724] text-white px-4 py-2 rounded-lg cursor-pointer"
          >
          <i className="fa-solid fa-bars"></i> Menu
          </button>

          <Outlet />
        </div>
      </div>

    <div className="absolute left-0 end-0 bg-[#ffffff] sm:flex z-50">
      <Footer/>
      </div>
    </>
  );
}
