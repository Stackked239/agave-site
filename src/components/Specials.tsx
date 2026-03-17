"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Utensils, Wine } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Lunch Specials",
    description:
      "Tuesday through Friday, 11am–3pm. Enjoy our curated lunch menu with quick, flavorful meals at special prices.",
  },
  {
    icon: Wine,
    title: "Signature Margaritas",
    description:
      "Handcrafted margaritas made with premium tequila, fresh-squeezed lime, and agave nectar. Try our Spicy Mango or Classic on the rocks.",
  },
  {
    icon: Clock,
    title: "Weekly Specials",
    description:
      "New specials every week featuring seasonal ingredients and chef-inspired creations. Follow us on Instagram for updates.",
  },
];

export default function Specials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #c8a96e 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            Don&apos;t Miss Out
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[var(--font-playfair)] text-4xl md:text-5xl text-agave-cream"
          >
            What&apos;s <span className="italic text-agave-gold">Special</span>
          </motion.h2>
          <div className="divider-gold w-16 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 text-center hover:border-agave-gold/30 transition-all duration-500 group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-agave-gold/10 flex items-center justify-center group-hover:bg-agave-gold/20 transition-colors duration-300">
                <feature.icon size={28} className="text-agave-gold" />
              </div>
              <h3 className="font-[var(--font-playfair)] text-xl text-agave-cream mb-3">
                {feature.title}
              </h3>
              <p className="text-agave-cream/60 text-sm leading-relaxed font-[var(--font-inter)]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
