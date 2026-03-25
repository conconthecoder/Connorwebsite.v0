"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const agencies = [
  {
    name: "Noties",
    role: "Talent Roster",
    desc: "Editorial & commercial representation through one of LA's most creative boutique agencies.",
    href: "#",
  },
  {
    name: "Stetts",
    role: "Model Portfolio",
    desc: "Comprehensive modeling portfolio showcasing runway, print, and campaign work.",
    href: "#",
  },
];

export default function Agencies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="py-32 px-8 md:px-16 border-t border-[#e5e3df]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-[#888] text-xs tracking-[0.4em] uppercase mb-4">
            Representation
          </p>
          <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-[#0d0d0d]">
            Agencies
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#e5e3df]">
          {agencies.map((agency, i) => (
            <motion.a
              key={agency.name}
              href={agency.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group bg-[#f8f7f5] p-10 md:p-16 flex flex-col justify-between min-h-[280px] hover:bg-[#0d0d0d] transition-colors duration-500"
            >
              <div>
                <p className="text-[#888] text-xs tracking-[0.3em] uppercase mb-4 group-hover:text-white/40 transition-colors duration-500">
                  {agency.role}
                </p>
                <h3 className="text-3xl md:text-4xl font-extralight tracking-tight text-[#0d0d0d] group-hover:text-white transition-colors duration-500">
                  {agency.name}
                </h3>
              </div>
              <div className="mt-8">
                <p className="text-[#888] text-sm leading-relaxed font-light group-hover:text-white/50 transition-colors duration-500 max-w-xs">
                  {agency.desc}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-4 h-px bg-[#888] group-hover:bg-white/40 transition-colors duration-500 group-hover:w-8 transition-[width] duration-500" />
                  <span className="text-xs tracking-[0.25em] uppercase text-[#888] group-hover:text-white/40 transition-colors duration-500">
                    View
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
