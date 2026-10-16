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
        className="w-full h-auto block hidden md:block"
      />
      <video
        src={IMAGES.heroVideoMobile}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-auto block md:hidden"
      />
    </section>
  );
}