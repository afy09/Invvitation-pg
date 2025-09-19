import React from "react";
import { motion } from "framer-motion";

const HeroTiga: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden sm:hidden font-lora">
      {/* Background */}
      <img className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" alt="Background Undangan" src="/images/bg-3.jpg" />

      <div className="relative z-10 flex flex-col justify-center gap-6 items-center h-full px-4 py-6 text-center">
        {/* Judul */}
        <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: "easeOut" }}>
          <p className="text-lg text-[#3e2117] font-semibold max-w-[90%]">
            PESANTREN BUKAN HANYA MENGAMALKAN ILMU AGAMA SAJA
            <br /> MELAINKAN MENDIDIK CALON PEMIMPIN BANGSA YANG
            <br /> MANDIRI DAN KREATIF
          </p>
        </motion.div>

        {/* Quote */}
        <motion.div className="flex justify-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}>
          <p className="text-[#3e2117] font-semibold">- KH. Ir. Hudori, Msc -</p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroTiga;
