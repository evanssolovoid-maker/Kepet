import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import EngineeringPage from "./pages/services/EngineeringPage";
import RealEstatePage from "./pages/services/RealEstatePage";
import MiningPage from "./pages/services/MiningPage";
import ConstructionPage from "./pages/services/ConstructionPage";
import AgriculturePage from "./pages/services/AgriculturePage";
import GeneralTradePage from "./pages/services/GeneralTradePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFoundPage from "./pages/NotFoundPage";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#1A1A1A] transition-colors duration-300">
      <Navbar />
      <ScrollToTop />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/engineering" element={<EngineeringPage />} />
          <Route path="/services/real-estate" element={<RealEstatePage />} />
          <Route path="/services/mining" element={<MiningPage />} />
          <Route path="/services/construction" element={<ConstructionPage />} />
          <Route path="/services/agriculture" element={<AgriculturePage />} />
          <Route path="/services/general-trade" element={<GeneralTradePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <WhatsAppButton />
    </div>
  );
}