import Navbar from "@/components/Navbar";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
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
    // Check if the coming link passed a specific section target
    const targetSection = location.state?.scrollToSection || location.hash?.replace("#", "");
    
    if (targetSection) {
      // Small timeout ensures the DOM elements are fully painted before measuring positions
      const timer = setTimeout(() => {
        const element = document.getElementById(targetSection);
        if (element) {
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
