import React, { useState } from "react";
import Header from "@/components/petfast/Header";
import Portal from "@/components/petfast/Portal";
import PetOwnerHero from "@/components/petfast/PetOwnerHero";
import HowItWorks from "@/components/petfast/HowItWorks";
import MascotFamily from "@/components/petfast/MascotFamily";
import WhyPetfast from "@/components/petfast/WhyPetfast";
import ProductLine from "@/components/petfast/ProductLine";
import VitalityQuiz from "@/components/petfast/VitalityQuiz";
import Testimonials from "@/components/petfast/Testimonials";
import CouponForm from "@/components/petfast/CouponForm";
import VetSection from "@/components/petfast/VetSection";
import TrustSection from "@/components/petfast/TrustSection";
import FAQ from "@/components/petfast/FAQ";
import Footer from "@/components/petfast/Footer";
import FunCTA from "@/components/petfast/FunCTA";

export default function Home() {
  const [mode, setMode] = useState("b2c");
  const [showPortal, setShowPortal] = useState(true);
  const [preselectedProduct, setPreselectedProduct] = useState(null);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePortalSelect = (selected) => {
    setMode(selected);
    setShowPortal(false);
    setTimeout(() => scrollToId(selected === "b2c" ? "quiz" : "veterinarios"), 150);
  };

  const handleQuizFinish = (productId) => {
    setPreselectedProduct(productId);
    scrollToId("cupon");
  };

  const handleMascotSelect = (productId) => {
    if (productId) {
      setPreselectedProduct(productId);
      scrollToId("cupon");
    } else {
      scrollToId("quiz");
    }
  };

  return (
    <div className="bg-white">
      {showPortal && <Portal onSelect={handlePortalSelect} />}
      <Header mode={mode} setMode={setMode} scrollToId={scrollToId} />

      {mode === "b2c" ? (
        <>
          <PetOwnerHero scrollToId={scrollToId} />
          <HowItWorks />
          <MascotFamily onSelectProduct={handleMascotSelect} />
          <WhyPetfast />
          <ProductLine />
          <VitalityQuiz onFinish={handleQuizFinish} />
          <Testimonials />
          <section id="cupon" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-slate-50">
            <CouponForm preselectedProduct={preselectedProduct} />
          </section>
          <FunCTA scrollToId={scrollToId} />
        </>
      ) : (
        <>
          <VetSection />
          <ProductLine />
          <TrustSection />
          <FAQ />
        </>
      )}

      <Footer />
    </div>
  );
}