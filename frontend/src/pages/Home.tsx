import Header from "../components/Header";
import Footer from "../components/Footer";
import Intro from "../components/Intro";
import SkillsRow from "../components/SkillsRow";
import ProjectGrid from "../components/ProjectGrid";
import ExperienceTrack from "../components/ExperienceTrack";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-signal focus:text-ink-900 focus:rounded-[var(--radius-button)]">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Intro />
        <SkillsRow />
        <ProjectGrid />
        <ExperienceTrack />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
