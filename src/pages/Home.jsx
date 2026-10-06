import React, { useState } from "react";
import Header from "@/components/petfast/Header";
import Portal from "@/components/petfast/Portal";
import PetOwnerHero from "@/components/petfast/PetOwnerHero";
import HowItWorks from "@/components/petfast/HowItWorks";
import MascotFamily from "@/components/petfast/MascotFamily";
import WhyPetfast from "@/components/petfast/WhyPetfast";
import InteractiveProducts from "@/components/petfast/InteractiveProducts";
import VetProductFamily from "@/components/petfast/VetProductFamily";
import VitalityQuiz from "@/components/petfast/VitalityQuiz";
import Testimonials from "@/components/petfast/Testimonials";
import CouponForm from "@/components/petfast/CouponForm";
import VetSection from "@/components/petfast/VetSection";
import TrustSection from "@/components/petfast/TrustSection";
import FAQ from "@/components/petfast/FAQ";
import Footer from "@/components/petfast/Footer";
import ProductModal from "@/components/petfast/ProductModal";

export default function Home() {
  const [mode, setMode] = useState("b2c");
  const [showPortal, setShowPortal] = useState(true);
  const [preselectedProduct, setPreselectedProduct] = useState(null);
  const [quizInitialPet, setQuizInitialPet] = useState(null);
  const [quizKey, setQuizKey] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePortalSelect = (selected) => {
    setMode(selected);
    setShowPortal(false);
    setTimeout(() => (selected === "b2c" ? window.scrollTo({ top: 0, behavior: "smooth" }) : scrollToId("veterinarios")), 150);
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

  const handleSelectPet = (pet) => {
    setQuizInitialPet(pet);
    setQuizKey((k) => k + 1);
    setTimeout(() => scrollToId("quiz"), 100);
  };

  return (
    <div className="bg-white">
      {showPortal && <Portal onSelect={handlePortalSelect} />}
      <Header mode={mode} setMode={setMode} scrollToId={scrollToId} />

      {mode === "b2c" ? (
        <>
          <PetOwnerHero scrollToId={scrollToId} />
          <MascotFamily onShowProduct={setSelectedProduct} onSelectPet={handleSelectPet} onStartQuiz={() => scrollToId("quiz")} />
          <HowItWorks />
          <VitalityQuiz key={quizKey} onFinish={handleQuizFinish} initialPet={quizInitialPet} />
          <WhyPetfast />
          <InteractiveProducts onShowProduct={setSelectedProduct} />
          <Testimonials />
          <section id="cupon" className="scroll-mt-20 py-12 px-4 sm:px-6 bg-slate-50">
            <CouponForm preselectedProduct={preselectedProduct} />
          </section>
        </>
      ) : (
        <>
          <PetOwnerHero />
          <VetProductFamily onShowProduct={setSelectedProduct} />
          <HowItWorks />
          <WhyPetfast />
          <InteractiveProducts onShowProduct={setSelectedProduct} />
          <section id="veterinarios" className="scroll-mt-20 py-12 px-4 sm:px-6 bg-slate-50">
            <VetSection />
          </section>
          <TrustSection />
          <FAQ />
        </>
      )}

      <ProductModal
        productId={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectCoupon={(id) => {
          setSelectedProduct(null);
          if (mode === "b2c") {
            setPreselectedProduct(id);
            scrollToId("cupon");
          } else {
            scrollToId("veterinarios");
          }
        }}
      />
      <Footer />
    </div>
  );
}