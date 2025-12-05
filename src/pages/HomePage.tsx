import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import Values from "../components/Values";
import Services from "../components/Services";
import CaseStudy from "../components/CaseStudy";
import VisionMission from "../components/VisionMission";
import FutureAspirations from "../components/FutureAspirations";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Values />
      <Services />
      <CaseStudy />
      <VisionMission />
      <FutureAspirations />
      <Contact />
      <Footer />
    </>
  );
}