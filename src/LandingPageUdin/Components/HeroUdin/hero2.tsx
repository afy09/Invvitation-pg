import React from "react";
import { motion } from "framer-motion";

const HeroTwo: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden sm:hidden font-lora">
      {/* Background */}
      <img className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" alt="Background Undangan" src="/images/bg-2.jpg" />

      <div className="relative z-10 flex flex-col justify-center gap-6 items-center h-full px-4 py-6 text-center">
        {/* Judul */}
        <div className="flex flex-col items-center">
          <motion.img
            src="/images/pg-tulisan.png"
            className="w-44 h-28"
            alt="Judul PG"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>

        {/* Logo */}
        <div className="flex justify-center -mb-16 mt-12">
          <motion.img
            src="/images/bg-pensi.png"
            className="w-full h-36"
            alt="Logo"
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </div>

      {/* Daun Dekorasi dengan animasi */}

      <motion.img
        src="/images/daun.png"
        alt="daun kanan atas"
        className="absolute -top-10 -right-16 w-56 h-56"
        initial={{ opacity: 0, x: 50, rotate: 20 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
      />

      <motion.img
        src="/images/daunbawah.png"
        alt="daun kiri bawah"
        className="absolute -bottom-6 -left-16 w-48 h-48"
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
      />
    </section>
  );
};

export default HeroTwo;
