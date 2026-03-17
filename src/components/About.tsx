"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-1.jpg"
                alt="Inside Agave Mexican Restaurant"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating accent image */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border-4 border-[#0e0e0e] shadow-2xl">
              <Image
                src="/images/about-2.jpg"
                alt="Agave food preparation"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-agave-gold/20 rounded-2xl" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4">
              Our Story
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-agave-cream leading-tight mb-6">
              A Taste of{" "}
              <span className="italic text-agave-gold">Tradition</span>
            </h2>
            <div className="divider-gold w-16 mb-8" />
            <p className="text-agave-cream/70 leading-relaxed font-[var(--font-inter)] mb-6">
              At Agave, every dish tells a story. From our slow-cooked carnitas
              and handmade tortillas to our signature birria tacos and sizzling
              fajitas, we bring the bold, authentic flavors of Mexico to the
              heart of Gastonia.
            </p>
            <p className="text-agave-cream/70 leading-relaxed font-[var(--font-inter)] mb-8">
              Our kitchen is driven by tradition — using recipes passed through
              generations, fresh ingredients sourced daily, and the kind of care
              that turns a meal into an experience. Whether you&apos;re here for
              a family dinner, a night out with friends, or catering your next
              big event, Agave is where Gastonia comes to celebrate.
            </p>
            <div className="flex flex-wrap gap-8">
              {[
                { number: "100+", label: "Menu Items" },
                { number: "5★", label: "Rated" },
                { number: "2022", label: "Est." },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-agave-gold font-[var(--font-playfair)] text-3xl">
                    {stat.number}
                  </p>
                  <p className="text-agave-cream/50 text-sm font-[var(--font-inter)] uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
