"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    platform: "Instagram",
    handle: "@connorjchung",
    href: "https://www.instagram.com/connorjchung",
  },
  {
    platform: "LinkedIn",
    handle: "connorchung",
    href: "https://www.linkedin.com/in/connorchung",
  },
  {
    platform: "ootd.day",
    handle: "Connor",
    href: "https://ootd.day",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen bg-[#0d0d0d] flex flex-col justify-between px-8 md:px-16 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-8">
          Connect
        </p>
        <h2 className="text-white font-extralight text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight max-w-2xl">
          Let&apos;s work<br />
          <span className="text-white/30">together.</span>
        </h2>

        <motion.a
          href="mailto:hello@connorchung.com"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="inline-flex items-center gap-4 mt-14 group"
        >
          <span className="text-white/60 text-sm md:text-base tracking-[0.1em] font-light group-hover:text-white transition-colors duration-300">
            hello@connorchung.com
          </span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/30 group-hover:text-white/60 transition-colors duration-300"
          >
            →
          </motion.span>
        </motion.a>
      </motion.div>

      {/* Socials + footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 pt-12 border-t border-white/10">
          {/* Social links */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            {socials.map((s) => (
              <a
                key={s.platform}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1"
              >
                <span className="text-white/30 text-xs tracking-[0.3em] uppercase">
                  {s.platform}
                </span>
                <span className="text-white/60 text-sm font-light group-hover:text-white transition-colors duration-300 tracking-wide">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>

          {/* Footer note */}
          <div className="text-white/20 text-xs tracking-[0.25em]">
            © {new Date().getFullYear()} Connor Chung
          </div>
        </div>
      </motion.div>
    </section>
  );
}
