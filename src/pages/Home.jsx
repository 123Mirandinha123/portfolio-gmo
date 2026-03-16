//import { ThemeToggle } from "../components/ThemeToggle";
import { WaveBackground } from "../components/WaveBackground";
import { Navbar } from "../components/NavBar";
import { CardBox } from "../components/CardBox";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectSection } from "../components/ProjectSection";
import { Footer } from "../components/Footer";




export const Home = () => {
  return (
    <div className="relative min-h-screen text-foreground overflow-hidden">
      <WaveBackground />
      <Navbar />
      <CardBox />
      <AboutSection/>
      <SkillsSection/>
      <ExperienceSection/>
      <ProjectSection/>
      <Footer/>
    </div>
  );
};