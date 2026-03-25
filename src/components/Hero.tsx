"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-end"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        {/* Placeholder gradient — swap with real photo */}
        <div
          className="w-full h-full bg-gradient-to-b from-[#d4cec5] via-[#c4bcb0] to-[#a89f94]"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 40% 20%, rgba(210,195,175,0.9) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 80%, rgba(160,145,130,0.8) 0%, transparent 50%)
            `,
          }}
        />
        {/* Photo placeholder label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white/30 select-none">
            <div className="text-xs tracking-[0.4em] uppercase">Add Hero Photo</div>
            <div className="text-xs mt-1 opacity-60">public/images/hero.jpg</div>
          </div>
        </div>
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />

      {/* Hero text */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 w-full px-8 md:px-16 pb-16 md:pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-white/70 text-xs tracking-[0.4em] uppercase mb-4">
            Model & Creative
          </p>
          <h1 className="text-white font-extralight text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tight">
            Connor<br />Chung
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-8 flex items-center gap-4"
        >
          <div className="w-8 h-px bg-white/50" />
          <span className="text-white/50 text-xs tracking-[0.3em] uppercase">
            Los Angeles
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-1/2 bg-white/60"
          />
        </div>
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase rotate-90 mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
