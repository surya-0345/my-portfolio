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

const SkillsAllSm = () => {
  return <div className="grid ml-3 sm:grid-cols-2 gap-12 md:grid-cols-4 my-12">

    {skills.map((item, index) => {
      return <div key={index} className="flex flex-col items-center">
        <item.icon className="text-7xl text-center text-green-400" />
        <p className="text-center mt-4">{item.skill}</p>
  </div>
})}


  </div>;
};

export default SkillsAllSm;
