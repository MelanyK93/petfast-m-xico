import React from "react";
import { IMAGES } from "./productsData";

export default function PetOwnerHero() {
  return (
    <section className="relative h-screen min-h-[560px] w-full overflow-hidden bg-black">
      <video
        src={IMAGES.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </section>
  );
}