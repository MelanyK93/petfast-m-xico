import React, { useState } from "react";
import { Instagram, Facebook, Mail, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { IMAGES } from "./productsData";

export default function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer id="cupon-footer" className="bg-[#0B1622] text-white/70">
      <div className="w-full">
        <img src={IMAGES.footerImageMobile} alt="PETFAST ¡Cuidarlos nunca fue tan fácil!" className="w-full h-auto object-cover sm:hidden" />
        <img src={IMAGES.footerImage} alt="PETFAST ¡Cuidarlos nunca fue tan fácil!" className="w-full h-auto object-cover hidden sm:block" />
      </div>
      <div className="pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-heading font-extrabold text-[#E4002B] text-3xl">Bimeda</span>
          </div>
          <p className="text-sm leading-relaxed mb-3">Global Excellence in Animal Health.</p>
          <img src={IMAGES.logo} alt="PETFAST" className="h-12 w-auto" />
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">Contacto</h4>
          <a href="mailto:contacto@petfast.com.mx" className="flex items-center gap-2 text-sm mb-2 hover:text-white">
            <Mail className="w-4 h-4" /> contacto@petfast.com.mx
          </a>
          <a href="tel:+525500000000" className="flex items-center gap-2 text-sm hover:text-white">
            <Phone className="w-4 h-4" /> (55) 0000-0000
          </a>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">Síguenos</h4>
          <div className="flex gap-3">
            <a
              href="https://instagram.com/petfastmx"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com/petfastmx"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">Legal</h4>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="text-sm hover:text-white underline">Aviso de privacidad</button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Aviso de privacidad</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-slate-600 leading-relaxed">
                Los datos que nos compartes en este sitio (nombre, correo, teléfono y datos de contacto) son
                utilizados únicamente por Bimeda México para fines de contacto comercial relacionados con PETFAST.
                No compartimos tu información con terceros ajenos a Bimeda.
              </p>
            </DialogContent>
          </Dialog>
          <p className="text-xs mt-4">Consulte siempre a su médico veterinario de confianza.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 text-xs text-white/40 text-center">
        © {new Date().getFullYear()} PETFAST · Bimeda. Sitio de generación de contactos, no realiza ventas directas.
      </div>
      </div>
    </footer>
  );
}