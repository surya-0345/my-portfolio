import React from "react";

const NavbarLogo = () => {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="flex flex-col justify-center">
        <span className="text-white font-mono font-bold tracking-widest text-base md:text-lg leading-none">
          SURIYA <span className="text-emerald-400">PRAKASH</span>
        </span>
      </div>

      {/* Subtle Availability Status Indicator */}
      <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[10px] font-mono font-semibold tracking-wider text-emerald-400 uppercase">
          Available
        </span>
      </div>
    </div>
  );
};

export default NavbarLogo;

