import React from "react";
import { Link } from "react-scroll";

const links = [
  { link: "Aboutme", section: "about" },
  { link: "Skills", section: "skills" },
  { link: "Projects", section: "projects" },
  { link: "Contact", section: "contact" },
];

const NavbarLinks = () => {
  return (
    <div>
      <ul className="flex gap-6 items-center justify-center text-md font-bold lg:flex-row sm:flex-col lg:relative sm:absolute sm:top-[120%] left-[50%] -translate-x-[50%] lg:text-md sm:text-xl sm:bg-cyan/30 sm:w-full  backdrop-blur-lg lg:bg-black py-4">
        {links.map((link, index) => {
          return (
            <li
              className="hover:text-[#1FAB89] transition-all duration-300 group sm:w-full sm:text-center"
              key={index}
            >
              <Link
                to={link.section}
                smooth={true}
                spy={true}
                duration={553}
                offset={-110}
              
              >{link.link}
              </Link>
              <div className="w-0 mx-auto bg-[#1FAB89] h-[1px] group-hover:w-full transition-full duration-500"></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default NavbarLinks;
