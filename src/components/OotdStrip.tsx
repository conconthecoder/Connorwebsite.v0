"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const ootdLooks = [
  { id: 1, src: "/images/ootd/look-1.jpg", label: "Look 01" },
  { id: 2, src: "/images/ootd/look-2.jpg", label: "Look 02" },
  { id: 3, src: "/images/ootd/look-3.jpg", label: "Look 03" },
  { id: 4, src: "/images/ootd/look-4.jpg", label: "Look 04" },
  { id: 5, src: "/images/ootd/look-5.jpg", label: "Look 05" },
  { id: 6, src: "/images/ootd/look-6.jpg", label: "Look 06" },
];

export default function OotdStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-32 overflow-hidden bg-[#f8f7f5]">
      {/* Header */}
      <div className="px-8 md:px-16 mb-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[#888] text-xs tracking-[0.4em] uppercase mb-3">
              Daily Looks
            </p>
            <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-[#0d0d0d]">
              ootd.day
            </h2>
          </div>
          <a
            href="https://ootd.day/connorchung"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.3em] uppercase text-[#888] hover:text-[#0d0d0d] transition-colors pb-1 border-b border-transparent hover:border-[#0d0d0d]"
          >
            View All
          </a>
        </div>
      </div>

      {/* Horizontal scroll strip */}
      <div className="relative">
        {/* Auto-scrolling marquee */}
        <motion.div
          ref={trackRef}
          className="flex gap-4 pl-8 md:pl-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ width: "max-content" }}
        >
          {/* Duplicate for seamless loop */}
          {[...ootdLooks, ...ootdLooks].map((look, i) => (
            <div
              key={`${look.id}-${i}`}
              className="relative flex-shrink-0 w-48 md:w-64 group"
            >
              <div className="aspect-[3/4] relative overflow-hidden bg-[#e8e4de]">
                <Image
                  src={look.src}
                  alt={look.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-end p-3 bg-gradient-to-t from-[#c8bfb0]/30 to-transparent">
                  <span className="text-[#0d0d0d]/20 text-xs tracking-[0.3em] uppercase">
                    {look.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f8f7f5] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#f8f7f5] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
