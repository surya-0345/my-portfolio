import React from "react";
import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";
import NavbarBtn from "./NavbarBtn";
import { FaHamburger } from "react-icons/fa";
import { useState } from "react";

const NavbarMain = () => {
  // State for Menu open

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // ---------------------------------------

  return (
    <nav className="max-w-[1300px] mx-auto w-full fixed left-[50%] -translate-x-[50%] z-20 flex gap-4 mt-4">
      <div className="ml-2 mr-2 flex w-full justify-between gap-4 items-center mx-auto max-w-[1200px] bg-black rounded rounded-l-full rounded-r-full px-6 border-[1px] border-[#42E6A4]">
        <NavbarLogo />
        <div className={`${menuOpen ? `sm:block` : `sm:hidden`} lg:block`}>
          <NavbarLinks />
        </div>

        <NavbarBtn />
      </div>
      <div className="flex lg:hidden sm:block p-6 mr-2 bg-black border-[1px] border-[#42E6A4] items-center justify-center rounded-full">
        <button
          className="text-2xl border border-[#42E6A4] rounded-full text-white px-2 py-1 flex items-center justify-center cursor-pointer"
          onClick={toggleMenu}
        >
          <FaHamburger />
        </button>
      </div>
    </nav>
  );
};

export default NavbarMain;
