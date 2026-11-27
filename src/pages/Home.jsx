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
import DistributorMap from "@/components/petfast/DistributorMap";
import OnlineStores from "@/components/petfast/OnlineStores";
import OnlinePurchase from "@/components/petfast/OnlinePurchase";
import BecomeDistributor from "@/components/petfast/BecomeDistributor";
import { X } from "lucide-react";

export default function Home() {
  const [mode, setMode] = useState("b2c");
  const [showPortal, setShowPortal] = useState(true);
  const [preselectedProduct, setPreselectedProduct] = useState(null);
  const [quizInitialPet, setQuizInitialPet] = useState(null);
  const [quizKey, setQuizKey] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showInfoForm, setShowCoupon] = useState(false);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePortalSelect = (selected) => {
    setMode(selected);
    setShowPortal(false);
    setTimeout(() => (selected === "b2c" ? scrollToId("quiz") : scrollToId("veterinarios")), 150);
  };

  const openInfoForm = (productId) => {
    if (productId) setPreselectedProduct(productId);
    setShowCoupon(true);
  };

  const handleQuizFinish = (productId) => {
    openInfoForm(productId);
  };

  const handleMascotSelect = (productId) => {
    if (productId) {
      openInfoForm(productId);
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
      <Header mode={mode} setMode={setMode} scrollToId={scrollToId} onOpenInfoForm={() => openInfoForm()} />

      {mode === "b2c" ? (
        <>
          <PetOwnerHero scrollToId={scrollToId} />
          <MascotFamily onShowProduct={setSelectedProduct} onSelectPet={handleSelectPet} onStartQuiz={() => scrollToId("quiz")} />
          <HowItWorks />
          <VitalityQuiz key={quizKey} onFinish={handleQuizFinish} initialPet={quizInitialPet} />
          <WhyPetfast />
          <InteractiveProducts onShowProduct={setSelectedProduct} />
          <Testimonials />
          <DistributorMap />
          <OnlinePurchase />
        </>
      ) : (
        <>
          <PetOwnerHero />
          <VetProductFamily onShowProduct={setSelectedProduct} />
          <HowItWorks />
          <WhyPetfast />
          <InteractiveProducts onShowProduct={setSelectedProduct} />
          <BecomeDistributor onCTA={() => scrollToId("veterinarios")} />
          <section id="veterinarios" className="scroll-mt-20 py-12 px-4 sm:px-6 bg-slate-50">
            <VetSection />
            <div className="max-w-5xl mx-auto mt-8">
              <OnlineStores />
            </div>
          </section>
          <OnlinePurchase />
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
            openInfoForm(id);
          } else {
            scrollToId("veterinarios");
          }
        }}
      />
      <Footer />

      {showInfoForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a1f44]/80 backdrop-blur-sm overflow-y-auto"
          onClick={() => setShowCoupon(false)}
        >
          <div className="w-full max-w-3xl my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowCoupon(false)}
              className="absolute -top-3 right-0 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-slate-100 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
            <CouponForm preselectedProduct={preselectedProduct} />
          </div>
        </div>
      )}
    </div>
  );
}