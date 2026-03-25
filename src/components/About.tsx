"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="about" ref={ref} className="py-32 px-8 md:px-16 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative"
        >
          <div className="aspect-[3/4] relative overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="Connor Chung"
              fill
              className="object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            {/* Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2a2520] to-[#1a1510] flex items-center justify-center">
              <div className="text-center text-white/10 select-none">
                <div className="text-xs tracking-[0.4em] uppercase">Add Photo</div>
                <div className="text-xs mt-1 opacity-60">public/images/about.jpg</div>
              </div>
            </div>
          </div>

          {/* Floating tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -bottom-6 -right-6 bg-[#f8f7f5] px-6 py-4"
          >
            <p className="text-[#0d0d0d] text-xs tracking-[0.3em] uppercase">
              Los Angeles
            </p>
            <p className="text-[#888] text-xs tracking-[0.2em] uppercase mt-1">
              Model & Creative
            </p>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-8">
            About
          </p>

          <h2 className="text-white font-extralight text-4xl md:text-5xl leading-tight tracking-tight mb-10">
            Redefining<br />
            <span className="text-white/40">what it means</span><br />
            to be seen.
          </h2>

          <div className="space-y-5 text-white/60 text-sm leading-loose font-light max-w-sm">
            <p>
              Connor Chung is a model and creative based in Los Angeles,
              known for a distinct sense of style that blends streetwear
              sensibility with high-fashion precision.
            </p>
            <p>
              With a portfolio spanning editorial shoots, runway, and
              brand campaigns, Connor brings a refined yet effortless
              aesthetic to every frame.
            </p>
            <p>
              Represented by Noties and Stetts. Every outfit tells a story.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/10">
            {[
              { num: "2", label: "Agencies" },
              { num: "∞", label: "Looks" },
              { num: "LA", label: "Based" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-white text-2xl font-extralight tracking-tight">
                  {stat.num}
                </div>
                <div className="text-white/30 text-xs tracking-[0.3em] uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
