"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Partners from "@/components/Partners";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import ProgramCategories from "@/components/ProgramCategories";
import CourseSegmentation from "@/components/CourseSegmentation";
import WhoShouldJoin from "@/components/WhoShouldJoin";
import CATFramework from "@/components/CATFramework";
import DeliveryProcess from "@/components/DeliveryProcess";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import Footer from "@/components/Footer";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return (
    <>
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
        <CTABanner onEnquireClick={openForm} />
      </main>
      <Footer />
      <LeadCaptureForm isOpen={isFormOpen} onClose={closeForm} />
    </>
  );
}
