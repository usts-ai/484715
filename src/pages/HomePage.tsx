import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import StatsSection from "../components/StatsSection";
import MissionsPreview from "../components/MissionsPreview";
import HowItWorks from "../components/HowItWorks";
import AppShowcase from "../components/AppShowcase";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <StatsSection />
        <MissionsPreview />
        <HowItWorks />
        <AppShowcase />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
