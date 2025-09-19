import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero4: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-09-20T20:00:00+07:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden sm:hidden font-lora">
      {/* Background */}
      <img className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" alt="Background Undangan" src="/images/bg-4.jpg" />

      <div className="relative z-10 flex flex-col justify-center gap-6 items-center h-full px-4 py-6 text-center">
        {/* Countdown */}
        <motion.div className="flex justify-center gap-4 mt-24" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}>
          {[
            { label: "Hari", value: timeLeft.days },
            { label: "Jam", value: timeLeft.hours },
            { label: "Menit", value: timeLeft.minutes },
            { label: "Detik", value: timeLeft.seconds },
          ].map((item, i) => (
            <div key={i} className="bg-[#3e2117] py-4 px-3 rounded-md text-white text-center">
              <div className="text-2xl font-bold">{item.value}</div>
              <div className="text-xs">{item.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Judul */}
        <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: "easeOut" }}>
          <p className="text-lg text-[#3e2117] font-semibold">
            SABTU, 20 SEPTEMBER 2025
            <br />
            Pukul 20.00 WIB
          </p>
        </motion.div>

        {/* Maps */}
        <motion.div className="flex justify-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}>
          <Link
            to="https://www.google.com/maps/place/Pondok+Pesantren+Modern+Ar-Ridho+Sentul+Bogor/@-6.5851826,106.8496349,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69c658af1d0f11:0xf504f99cbd387a39!8m2!3d-6.5851879!4d106.8522098!16s%2Fg%2F1hhx5lf7m?entry=ttu&g_ep=EgoyMDI1MDkxNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank">
            <div className="text-white font-semibold bg-[#3e2117] px-5 py-2 rounded-full">Maps</div>
          </Link>
        </motion.div>

        {/* Alamat */}
        <motion.div className="flex justify-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}>
          <p className="text-[#3e2117] font-semibold">
            Jl. Parung Aleng, RT.003/RW.003, Cikeas, <br />
            Kec. Sukaraja, Kabupaten Bogor, Jawa Barat
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero4;
