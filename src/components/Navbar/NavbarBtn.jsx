import React from "react";
import { LuSquareArrowDownRight } from "react-icons/lu";
import { Link } from "react-scroll";

const NavbarBtn = ({ onClick }) => {
  return (
    <Link
      to="contact"
      smooth={true}
      duration={500}
      offset={-90}
      onClick={onClick}
      className="inline-block"
    >
      <button
        type="button"
        className="relative group overflow-hidden flex items-center justify-center gap-2 text-xs md:text-sm font-semibold px-4 py-2 rounded-xl bg-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(52,211,153,0.2)] hover:shadow-[0_0_25px_rgba(52,211,153,0.45)] hover:bg-emerald-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
      >
        {/* Light sweep effect on hover */}
        <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

        <span>Hire Me</span>
        <LuSquareArrowDownRight className="text-base group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-300" />
      </button>
    </Link>
  );
};

export default NavbarBtn;

