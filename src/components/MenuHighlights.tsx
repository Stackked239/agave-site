"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    name: "Birria Tacos",
    description:
      "Slow-braised lamb birria in handmade tortillas, dipped in rich consommé and topped with fresh cilantro and onions.",
    category: "Signature",
    image: "/images/hero-1.jpg",
  },
  {
    name: "Parrillada De Mariscos",
    description:
      "A sizzling seafood platter with shrimp, fish, and calamari grilled to perfection with Mexican spices and fresh lime.",
    category: "Seafood",
    image: "/images/hero-seafood.jpg",
  },
  {
    name: "Street Tacos",
    description:
      "Authentic street-style tacos with your choice of carne asada, carnitas, al pastor, or chicken on double corn tortillas.",
    category: "Traditional",
    image: "/images/about-1.jpg",
  },
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32" id="highlights">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e0e] via-agave-dark/20 to-[#0e0e0e]" />

      <div className="relative max-w-7xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            From Our Kitchen
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[var(--font-playfair)] text-4xl md:text-5xl text-agave-cream"
          >
            Signature <span className="italic text-agave-gold">Dishes</span>
          </motion.h2>
          <div className="divider-gold w-16 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-agave-gold/90 text-agave-charcoal text-xs uppercase tracking-wider font-semibold rounded-full font-[var(--font-inter)]">
                    {dish.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-[var(--font-playfair)] text-2xl text-white mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-white/70 text-sm font-[var(--font-inter)] leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="inline-block px-8 py-4 border border-agave-gold/40 text-agave-gold font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-gold hover:text-agave-charcoal transition-all duration-300 font-[var(--font-inter)]"
          >
            Explore Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
