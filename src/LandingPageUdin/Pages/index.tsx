import React, { useRef, useEffect, useState } from "react";
import { FaMusic } from "react-icons/fa";
import { TbMusicOff } from "react-icons/tb";
import HeroUdin from "../Components/HeroUdin";
import HeroTwo from "../Components/HeroUdin/hero2";
import HeroTiga from "../Components/HeroUdin/hero3";
import Hero4 from "../Components/HeroUdin/hero4";
import Hero5 from "../Components/HeroUdin/hero5";
import Hero6 from "../Components/HeroUdin/hero6";

const LandingPageUdin: React.FC = () => {
  const berandaRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const Icon = FaMusic as React.FC<React.SVGProps<SVGSVGElement>>;
  const Icon2 = TbMusicOff as React.FC<React.SVGProps<SVGSVGElement>>;

  const [isLocked, setIsLocked] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false); // 🎵 status musik
  const [toParam, setToParam] = useState<string | null>(null);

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

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Autoplay gagal:", err));
    }
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const handleOpenInvitation = () => {
    setIsLocked(false);
    playMusic(); // 🔊 musik nyala
    setTimeout(() => {
      nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <section className="font-lora max-w-[1440px] mx-auto relative">
      {/* elemen audio (hidden) */}
      <audio ref={audioRef} loop>
        <source src="/audio/audiopg.mp3" type="audio/mpeg" />
      </audio>

      <section className="grid grid-cols-1">
        <div ref={berandaRef}>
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

      {/* 🎵 Tombol musik - muncul hanya setelah open invitation */}
      {!isLocked && (
        <button onClick={toggleMusic} className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center z-50">
          {isPlaying ? <Icon /> : <Icon2 />}
        </button>
      )}
    </section>
  );
};

export default LandingPageUdin;
