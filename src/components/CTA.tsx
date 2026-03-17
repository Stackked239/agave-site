"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background Image */}
      <Image
        src="/images/hero-1.jpg"
        alt="Agave Restaurant atmosphere"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-agave-dark/50 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
        >
          Celebrate With Us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-[var(--font-playfair)] text-4xl md:text-6xl text-white leading-tight mb-6"
        >
          Catering for Every{" "}
          <span className="italic text-agave-gold">Occasion</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/70 text-lg font-[var(--font-inter)] leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          From corporate events to family celebrations, let Agave bring the
          fiesta to you. Customized menus, professional service, and flavors
          your guests won&apos;t forget.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/catering"
            className="px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
          >
            Plan Your Event
          </a>
          <a
            href="https://www.eatdrinkagave.com/gift-cards"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-white/30 text-white font-semibold uppercase tracking-wider text-sm rounded-full hover:border-agave-gold hover:text-agave-gold transition-all duration-300 font-[var(--font-inter)]"
          >
            Gift Cards
          </a>
        </motion.div>
      </div>
    </section>
  );
}
