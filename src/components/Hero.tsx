"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-seafood.jpg"
        alt="Parrillada De Mariscos at Agave Mexican Restaurant"
        fill
        className="object-cover"
        priority
        quality={90}
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#0e0e0e]" />

      {/* Decorative Gold Lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-agave-gold/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="text-agave-gold uppercase tracking-[0.4em] text-xs md:text-sm font-[var(--font-inter)] mb-6">
            Gastonia&apos;s Premier Mexican Restaurant
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="font-[var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl text-white text-shadow-hero max-w-4xl leading-[1.1]"
        >
          Serving Mexican
          <br />
          <span className="italic text-agave-gold">Traditional</span>
          <br />
          & More
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-6 text-agave-cream/70 text-base md:text-lg max-w-xl font-[var(--font-inter)] leading-relaxed"
        >
          Bold flavors, fresh ingredients, and the warmth of authentic Mexican
          hospitality — right here in Gastonia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="https://www.eatdrinkagave.com/s/order"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
          >
            Order Online
          </a>
          <a
            href="/menu"
            className="px-8 py-4 border border-agave-cream/30 text-agave-cream font-semibold uppercase tracking-wider text-sm rounded-full hover:border-agave-gold hover:text-agave-gold transition-all duration-300 font-[var(--font-inter)]"
          >
            View Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-agave-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
