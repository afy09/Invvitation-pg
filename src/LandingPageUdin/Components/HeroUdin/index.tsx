import React from "react";
import { motion } from "framer-motion";

interface HeroUdinProps {
  onOpenInvitation: () => void;
  toParam: string | null; // ⬅️ bisa null
}

const HeroUdin: React.FC<HeroUdinProps> = ({ onOpenInvitation, toParam }) => {
  return (
    <section className="relative w-full h-screen overflow-hidden text-white sm:hidden font-lora">
      <img className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" alt="Background Undangan" src="/images/bg-undangan.png" />

      <div className="relative z-10 flex flex-col justify-center gap-6 items-center h-full px-4 py-6 text-center">
        {/* Judul */}
        <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <h1 className="text-[22px] font-bold text-[#4B352A] mb-1">PANGGUNG GEMBIRA 2025</h1>
          <h2 className="font-extrabold mb-2 text-[21px] text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-orange-500 to-yellow-400">AR-RAASYID GENERATION</h2>
          <p className="text-sm font-medium text-[#3e2117]">AR-RIDHO SENTUL MODERN ISLAMIC BOARDING SCHOOL</p>
        </motion.div>

        {/* Logo */}
        <motion.div className="flex justify-center mt-2" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <img src="/images/logo-pg.png" className="w-48 h-56" alt="Logo" />
        </motion.div>

        {/* Kepada Yth */}
        <motion.div className="text-center mb-1" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
          <p className="text-sm text-black font-semibold">
            Kepada Yth: <br />
            {toParam}
          </p>
        </motion.div>

        {/* Tombol */}
        <motion.button
          onClick={onOpenInvitation}
          className="mb-4 bg-[#b4b4b4] hover:bg-gray-300 text-[#3e2117] font-semibold py-1 px-6 rounded-full shadow-md"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}>
          Open Invitation
        </motion.button>
      </div>
    </section>
  );
};

export default HeroUdin;
