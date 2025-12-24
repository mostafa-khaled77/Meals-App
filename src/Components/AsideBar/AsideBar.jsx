import React from "react";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

export default function AsideBar() {
  return (
    <>
      <div>
        <img src={logo} alt="logo" className="w-full my-2 p-4" />
        <div className="flex flex-col">
          <ul className="flex flex-col gap-5">
            <li className="text-lg bg-[#F29724] mx-3 rounded-xl py-2 text-start ps-1 text-white cursor-pointer shadow-lg shadow-orange-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-50 transition-all duration-150">
              <Link to="/" className="flex gap-3 items-baseline mx-3 font-semibold">
                <i className="fa-solid fa-utensils ps-2"></i>
                Meals
              </Link>
            </li>
            <li className="text-lg mx-3 rounded-xl py-2 text-start ps-1 text-black border border-gray-400 cursor-pointer hover:scale-105 transition-all duration-150">
              <Link to="/" className="flex gap-3 items-baseline mx-3 font-medium">
                <i className="fa-solid fa-utensils ps-2"></i>
                Ingredients
              </Link>
            </li>
            <li className="text-lg mx-3 rounded-xl py-2 text-start ps-1 text-black border border-gray-400 cursor-pointer hover:scale-105 transition-all duration-150">
              <Link to="/" className="flex gap-3 items-baseline mx-3 font-medium">
                <i className="fa-solid fa-utensils ps-2"></i>
                Area
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
