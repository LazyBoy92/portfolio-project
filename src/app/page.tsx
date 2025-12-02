import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import PortfolioSection from '../components/PortfolioSection';
import Footer from '../components/Footer';
import LandingHero from "@/components/LandingHero";
import SkillsSection from '@/components/SkillsSection';
import CertificateSection from '@/components/CertificateSection';
import ContactSection from '@/components/ContactSection';

export default function Page() {
  return (
    <>
      <LandingHero />
      <Header />
      <Hero />
      <SkillsSection/>
      <CertificateSection />
      <PortfolioSection />
      <ContactSection/>
      <Footer />
      
    </>
  );
}