"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";

const hours = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tuesday", time: "11:00 AM – 9:00 PM" },
  { day: "Wednesday", time: "11:00 AM – 9:00 PM" },
  { day: "Thursday", time: "11:00 AM – 9:00 PM" },
  { day: "Friday", time: "11:00 AM – 9:00 PM" },
  { day: "Saturday", time: "11:00 AM – 9:00 PM" },
  { day: "Sunday", time: "11:00 AM – 9:00 PM" },
];

export default function LocationHours() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32" id="location">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e0e] via-agave-dark/10 to-[#0e0e0e]" />

      <div className="relative max-w-7xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            Visit Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[var(--font-playfair)] text-4xl md:text-5xl text-agave-cream"
          >
            Find <span className="italic text-agave-gold">Agave</span>
          </motion.h2>
          <div className="divider-gold w-16 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-square lg:aspect-auto lg:min-h-[500px] rounded-2xl overflow-hidden border border-agave-gold/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3270.5!2d-81.1548!3d35.2621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8856e8a5a6da1f25%3A0x4d0f2b95f5b6e02d!2sAgave%20Mexican%20Restaurant!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Agave Mexican Restaurant location"
              className="absolute inset-0"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            {/* Contact Info */}
            <div className="mb-10">
              <h3 className="font-[var(--font-playfair)] text-2xl text-agave-cream mb-6">
                Contact & Directions
              </h3>
              <div className="space-y-4">
                <a
                  href="https://maps.google.com/?q=1414+E+Franklin+Blvd+Gastonia+NC+28054"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 text-agave-cream/70 hover:text-agave-gold transition-colors group"
                >
                  <MapPin
                    size={20}
                    className="text-agave-gold mt-1 shrink-0"
                  />
                  <div className="font-[var(--font-inter)]">
                    <p className="font-medium text-agave-cream group-hover:text-agave-gold transition-colors">
                      1414 E Franklin Blvd
                    </p>
                    <p className="text-sm">Gastonia, NC 28054</p>
                  </div>
                </a>
                <a
                  href="tel:+17048544848"
                  className="flex items-center gap-4 text-agave-cream/70 hover:text-agave-gold transition-colors font-[var(--font-inter)]"
                >
                  <Phone size={20} className="text-agave-gold shrink-0" />
                  <span>(704) 854-4848</span>
                </a>
                <a
                  href="mailto:info@eatdrinkagave.com"
                  className="flex items-center gap-4 text-agave-cream/70 hover:text-agave-gold transition-colors font-[var(--font-inter)]"
                >
                  <Mail size={20} className="text-agave-gold shrink-0" />
                  <span>info@eatdrinkagave.com</span>
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock size={20} className="text-agave-gold" />
                <h3 className="font-[var(--font-playfair)] text-xl text-agave-cream">
                  Hours of Operation
                </h3>
              </div>
              <ul className="space-y-3 font-[var(--font-inter)]">
                {hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between text-sm border-b border-agave-gold/5 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-agave-cream/80">{h.day}</span>
                    <span
                      className={
                        h.closed
                          ? "text-agave-red font-medium"
                          : "text-agave-gold"
                      }
                    >
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Directions Button */}
            <a
              href="https://maps.google.com/?q=1414+E+Franklin+Blvd+Gastonia+NC+28054"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
            >
              <Navigation size={16} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
