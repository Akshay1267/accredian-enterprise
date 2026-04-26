"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

// Lazy-load below-fold components for faster initial page load
const Stats = dynamic(() => import("@/components/Stats"));
const Partners = dynamic(() => import("@/components/Partners"));
const AccredianEdge = dynamic(() => import("@/components/AccredianEdge"));
const DomainExpertise = dynamic(() => import("@/components/DomainExpertise"));
const ProgramCategories = dynamic(() => import("@/components/ProgramCategories"));
const CourseSegmentation = dynamic(() => import("@/components/CourseSegmentation"));
const WhoShouldJoin = dynamic(() => import("@/components/WhoShouldJoin"));
const CATFramework = dynamic(() => import("@/components/CATFramework"));
const DeliveryProcess = dynamic(() => import("@/components/DeliveryProcess"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const CTABanner = dynamic(() => import("@/components/CTABanner"));
const LeadCaptureForm = dynamic(() => import("@/components/LeadCaptureForm"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return (
    <>
      <ScrollProgress />
      <Navbar onEnquireClick={openForm} />
      <main>
        <Hero onEnquireClick={openForm} />
        <Stats />
        <Partners />
        <AccredianEdge />
        <DomainExpertise />
        <ProgramCategories />
        <CourseSegmentation />
        <WhoShouldJoin />
        <CATFramework />
        <DeliveryProcess />
        <Testimonials />
        <FAQ />
        <CTABanner onEnquireClick={openForm} />
      </main>
      <Footer />
      <BackToTop />
      <LeadCaptureForm isOpen={isFormOpen} onClose={closeForm} />
    </>
  );
}
