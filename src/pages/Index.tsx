import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import TimelineSection from "@/components/TimelineSection";
import PortfolioSection from "@/components/PortfolioSection";
import GraphicsSection from "@/components/GraphicsSection";
import ResumeSection from "@/components/ResumeSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";
// Testimonials removed — add back when you have real testimonials
// import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // 1. Check if the returning link passed a specific section state or hash
    const targetSection = location.state?.scrollToSection || location.hash?.replace("#", "");
    
    if (targetSection) {
      // 2. Give the DOM a tiny fraction of a second to render before calculating scroll positions
      const timer = setTimeout(() => {
        const element = document.getElementById(targetSection);
        if (element) {
          // 3. Smoothly scroll the targeted section right into the center of the viewport
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <TimelineSection />
      <PortfolioSection />
      <CertificatesSection />
      <ResumeSection />
      <GraphicsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;

// const Index = () => {
//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
//       <HeroSection />
//       <AboutSection />
//       <SkillsSection />
//       <TimelineSection />
//       <PortfolioSection />
//       <CertificatesSection />
//       <ResumeSection />
//       <GraphicsSection />
//       <ContactSection />
//       <Footer />
//     </div>
//   );
// };

// export default Index;
