"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

// Portfolio items — swap src with real image paths
const portfolioItems = [
  {
    id: 1,
    category: "Editorial",
    title: "Noties",
    src: "/images/portfolio/noties-1.jpg",
    aspect: "portrait",
    size: "large",
  },
  {
    id: 2,
    category: "Runway",
    title: "Stetts",
    src: "/images/portfolio/stetts-1.jpg",
    aspect: "portrait",
    size: "small",
  },
  {
    id: 3,
    category: "OOTD",
    title: "ootd.day",
    src: "/images/portfolio/ootd-1.jpg",
    aspect: "portrait",
    size: "small",
  },
  {
    id: 4,
    category: "Editorial",
    title: "Campaign",
    src: "/images/portfolio/editorial-1.jpg",
    aspect: "landscape",
    size: "wide",
  },
  {
    id: 5,
    category: "OOTD",
    title: "Street Style",
    src: "/images/portfolio/ootd-2.jpg",
    aspect: "portrait",
    size: "medium",
  },
  {
    id: 6,
    category: "Stetts",
    title: "Portfolio",
    src: "/images/portfolio/stetts-2.jpg",
    aspect: "portrait",
    size: "medium",
  },
  {
    id: 7,
    category: "OOTD",
    title: "Looks",
    src: "/images/portfolio/ootd-3.jpg",
    aspect: "portrait",
    size: "large",
  },
  {
    id: 8,
    category: "Editorial",
    title: "Noties II",
    src: "/images/portfolio/noties-2.jpg",
    aspect: "portrait",
    size: "small",
  },
];

const filters = ["All", "Editorial", "OOTD", "Runway", "Stetts"];

function PortfolioCard({
  item,
  index,
}: {
  item: (typeof portfolioItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className={`relative overflow-hidden group ${
        item.size === "large"
          ? "col-span-2 row-span-2"
          : item.size === "wide"
          ? "col-span-2"
          : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`relative w-full overflow-hidden bg-[#e8e4de] ${
          item.size === "large"
            ? "aspect-[3/4]"
            : item.size === "wide"
            ? "aspect-[16/9]"
            : "aspect-[3/4]"
        }`}
      >
        {/* Image */}
        <Image
          src={item.src}
          alt={item.title}
          fill
          className={`object-cover transition-transform duration-700 ease-out ${
            hovered ? "scale-105" : "scale-100"
          }`}
          onError={(e) => {
            // Hide broken images gracefully
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />

        {/* Placeholder shown when no image */}
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-[#c8bfb0]/40 to-transparent">
          <div className="text-[#0d0d0d]/20 text-xs tracking-[0.3em] uppercase">
            {item.category}
          </div>
        </div>

        {/* Hover overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-[#0d0d0d]/60 flex items-end p-6"
        >
          <div>
            <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-1">
              {item.category}
            </p>
            <h3 className="text-white text-lg font-light tracking-wider">
              {item.title}
            </h3>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter(
          (item) =>
            item.category === activeFilter ||
            item.title.includes(activeFilter)
        );

  return (
    <section id="work" className="py-32 px-8 md:px-16">
      {/* Section header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        <div>
          <p className="text-[#888] text-xs tracking-[0.4em] uppercase mb-4">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-[#0d0d0d]">
            Portfolio
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`text-xs tracking-[0.25em] uppercase transition-all duration-300 pb-0.5 ${
                activeFilter === f
                  ? "text-[#0d0d0d] border-b border-[#0d0d0d]"
                  : "text-[#888] hover:text-[#0d0d0d]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
      >
        {filtered.map((item, i) => (
          <PortfolioCard key={item.id} item={item} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
