import React from "react";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa6";
import { TbBrandJavascript } from "react-icons/tb";
import { SiTailwindcss } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri";
import { FaJava } from "react-icons/fa6";
import { SiSpringboot } from "react-icons/si";
import { TbBrandMysql } from "react-icons/tb";
import Skillssingle from "./Skillssingle";

const skills = [
  {
    skill: "Html",
    icon: FaHtml5,
  },
  {
    skill: "Css",
    icon: FaCss3Alt,
  },
  {
    skill: "JavaScript",
    icon: TbBrandJavascript,
  },
  {
    skill: "TailwindCss",
    icon: SiTailwindcss,
  },
  {
    skill: "React Js",
    icon: RiReactjsLine,
  },
  {
    skill: "Java",
    icon: FaJava,
  },
  {
    skill: "SpringBoot",
    icon: SiSpringboot,
  },
  {
    skill: "Sql",
    icon: TbBrandMysql,
  },
];

const SkillsAll = () => {
  return (
    <div className=" flex justify-center">
      <div className="flex gap-2 relative max-w-[1200px] sm:flex-col md:flex-row">
        {skills.map((item, index) => {
          return (
            <Skillssingle
              key={index}
              text={item.skill}
              imgSvg={<item.icon />}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SkillsAll;
