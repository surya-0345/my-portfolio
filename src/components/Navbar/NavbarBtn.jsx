import React from "react";
import { LuSquareArrowDownRight } from "react-icons/lu";
import { Link } from "react-scroll";

const NavbarBtn = () => {
  return (

 <Link
        to="contact" // matches id in Projects section
        smooth={true}
        duration={500}
        offset={-70} // adjust if you have a fixed navbar
      >


    <button
      className="flex items-center gap-2 text-[17px] justify-center border border-green-600 px-4 py-1 rounded-full font-bold  bg-gradient-to-r from-emerald-500 to-green-600
      hover:from-green-600 hover:to-emerald-400 hover:scale-110 transition-all duration-300 hover:border-amber-600 hover:shadow-cyanShadow mr-5"
    >
      Hire Me
      <div className="sm:hidden md:block">
        <LuSquareArrowDownRight />
      </div>
    </button>
</Link>

    
  );
};

export default NavbarBtn;
