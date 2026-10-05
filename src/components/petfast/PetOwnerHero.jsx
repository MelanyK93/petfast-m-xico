import React from "react";
import { IMAGES } from "./productsData";

export default function PetOwnerHero() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <video
        src={IMAGES.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-auto block"
      />
    </section>
  );
}