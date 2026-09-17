import React, { useState } from "react";
import Header from "@/components/petfast/Header";
import Portal from "@/components/petfast/Portal";
import Hero from "@/components/petfast/Hero";
import WhyPetfast from "@/components/petfast/WhyPetfast";
import ProductLine from "@/components/petfast/ProductLine";
import VitalityQuiz from "@/components/petfast/VitalityQuiz";
import Testimonials from "@/components/petfast/Testimonials";
import CouponForm from "@/components/petfast/CouponForm";
import VetSection from "@/components/petfast/VetSection";
import TrustSection from "@/components/petfast/TrustSection";
import FAQ from "@/components/petfast/FAQ";
import Footer from "@/components/petfast/Footer";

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

  return (
    <div className="bg-white">
      {showPortal && <Portal onSelect={handlePortalSelect} />}
      <Header mode={mode} setMode={setMode} scrollToId={scrollToId} />
      <Hero scrollToId={scrollToId} />
      <WhyPetfast />
      <ProductLine />
      <VitalityQuiz onFinish={handleQuizFinish} />
      <Testimonials />
      <section id="cupon" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-slate-50">
        <CouponForm preselectedProduct={preselectedProduct} />
      </section>
      <VetSection />
      <TrustSection />
      <FAQ />
      <Footer />
    </div>
  );
}