import React from "react";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <>
      <div className="flex flex-col flex-1 z-50">
        <div className="flex flex-1 px-2 py-8 justify-between items-center border-b border-gray-300">
          <a
            href="#"
            className="flex justify-center items-center cursor-pointer"
          >
            <img src={logo} alt="logo" className="w-10" />
            <span className="text-2xl font-semibold pl-3">Recipe</span>
          </a>

          <div className="text-blue-700 font-bold text-2xl">Route</div>
        </div>

        <div className="text-center">
          <p className="block text-sm text-gray-500 sm:text-center py-7">
            © 2025 Mostafa Khalid™. All Rights Reserved.
          </p>
        </div>
      </div>
    </>
  );
}
