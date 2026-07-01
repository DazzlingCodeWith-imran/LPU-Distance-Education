import TopBar from "./TopBar";
import MiddleBar from "./MiddleBar";
import Navbar from "./Navbar";
import HeroSlider from "../hero/HeroSlider";
import AboutSection from '../about/AboutSection'
import CallToAction from "../../common/cta/CallToAction";
import Announcements from "../../common/Announcements/Announcements";
import Rankings from "../../common/Rankings/Rankings";
import Programs from "../../programs/Programs";
import UniversityHighlights from "../../common/universityHighlights/UniversityHighlights";
import LpuInNumbers from "../../common/lpuNumbers/LPUNumbers";
import AwardsAccolades from "../../common/AwardsAccolades/AwardsAccolades";
import DreamDegree from "../../common/DreamDegree/DreamDegree";
import VibrantExperience from "../../common/VibrantExperience/VibrantExperience";
import WorkshopsSeminars from "../../common/WorkshopsSeminars/WorkshopsSeminars";
import StudentInduction from '../../common/StudentInduction/StudentInduction'
import LpuEconnect from "../../common/LpuEconnect/LpuEconnect";
import CampusVisit from '../../common/CampusVisit/CampusVisit'
import AlumniFame from "../../common/AlumniFame/AlumniFame";
import ToppersSection from '../../common/ToppersSection/ToppersSection'
import PremiumFAQ from "../../common/PremiumFAQ/PremiumFAQ";
import PremiumCTA from '../../common/PremiumCTA/PremiumCTA'
import ExploreMore from "../../common/ExploreMore/ExploreMore";
import PremiumFooter from "../PremiumFooter/PremiumFooter";

const Header = () => {
  return (
    <>
      <TopBar />
      <MiddleBar />
      <Navbar />
      <HeroSlider/>
      <AboutSection/>
      <CallToAction/>
      <Announcements/>
      <Rankings/>
      <Programs/>
      <UniversityHighlights/>
      <AwardsAccolades/>
      <LpuInNumbers/>
      <DreamDegree/>
      <VibrantExperience/>
      <WorkshopsSeminars/>
      <StudentInduction/>
      <LpuEconnect/>
      <CampusVisit/>
      <AlumniFame/>
      <ToppersSection/>
      <PremiumFAQ/>
      <PremiumCTA/>
      <ExploreMore/>
      <PremiumFooter/>
    </>
  );
};

export default Header;