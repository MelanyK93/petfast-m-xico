import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { IMAGES } from "./productsData";
import Footer from "./Footer";

export default function LegalLayout({ children }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="PETFAST" className="h-9 w-auto" />
            <img src={IMAGES.bimedaLogo} alt="Bimeda" className="h-8 w-auto hidden sm:block" />
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-bold text-[#005CB9] hover:text-[#F2854D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10 sm:py-14">{children}</main>

      <Footer />
    </div>
  );
}