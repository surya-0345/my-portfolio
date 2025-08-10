import React from "react";
import NavbarMain from "./components/Navbar/NavbarMain";
import HeroMain from "./components/heroSection/HeroMain";
import SubHeroTxt from "./components/heroSection/subHeroTxt";
import SkillsMain from "./components/skills/SkillsMain";
import ProjectsMain from "./components/projects/ProjectsMain";
import CertificatesMain from "./components/certificates/CertificatesMain";
import ContactMain from "./components/contactMe/ContactMain";
import ResumeMain from "./components/resume/ResumeMain";
import Footer from "./components/footer/Footer";
import AboutMain from "./components/about/AboutMain";

const App = () => {
  return (
    <main className="">
      <NavbarMain />
      <HeroMain />
      <SubHeroTxt />
      <AboutMain />
      <SkillsMain />
      <CertificatesMain/>
      <ProjectsMain />
      <ResumeMain />
      <ContactMain />
      <Footer/>
      
      {/* <HelperspaceSection /> */}
      
    </main>
  );
};

export default App;
