import React, { useRef, useEffect, useState } from "react";
import HeroUdin from "../Components/HeroUdin";
import HeroTwo from "../Components/HeroUdin/hero2";
import HeroTiga from "../Components/HeroUdin/hero3";
import Hero4 from "../Components/HeroUdin/hero4";
import Hero5 from "../Components/HeroUdin/hero5";
import Hero6 from "../Components/HeroUdin/hero6";

const LandingPageUdin: React.FC = () => {
  const berandaRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);

  const [isLocked, setIsLocked] = useState(true);
  const [toParam, setToParam] = useState<string | null>(null); // ⬅️ awalnya null

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to) {
      setToParam(decodeURIComponent(to));
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = isLocked ? "hidden" : "auto";
  }, [isLocked]);

  const handleOpenInvitation = () => {
    setIsLocked(false);
    setTimeout(() => {
      nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <section className="font-lora max-w-[1440px] mx-auto">
      <section className="grid grid-cols-1">
        <div ref={berandaRef}>
          {/* ⬅️ lempar param (null kalau belum ketangkap) */}
          <HeroUdin onOpenInvitation={handleOpenInvitation} toParam={toParam} />
        </div>

        <div ref={nextSectionRef}>
          <HeroTwo />
        </div>

        <HeroTiga />
        <Hero4 />
        <Hero5 />
        <Hero6 />
      </section>
    </section>
  );
};

export default LandingPageUdin;
