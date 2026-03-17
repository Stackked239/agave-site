"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Navigation,
} from "lucide-react";

const hours = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tuesday", time: "11:00 AM – 9:00 PM" },
  { day: "Wednesday", time: "11:00 AM – 9:00 PM" },
  { day: "Thursday", time: "11:00 AM – 9:00 PM" },
  { day: "Friday", time: "11:00 AM – 9:00 PM" },
  { day: "Saturday", time: "11:00 AM – 9:00 PM" },
  { day: "Sunday", time: "11:00 AM – 9:00 PM" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-[var(--font-playfair)] text-5xl md:text-7xl text-agave-cream"
          >
            Contact <span className="italic text-agave-gold">Us</span>
          </motion.h1>
          <div className="divider-gold w-16 mx-auto mt-6" />
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - Info */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <motion.a
                href="https://maps.google.com/?q=1414+E+Franklin+Blvd+Gastonia+NC+28054"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-6 flex items-start gap-5 group cursor-pointer block"
              >
                <div className="w-12 h-12 rounded-full bg-agave-gold/10 flex items-center justify-center shrink-0 group-hover:bg-agave-gold/20 transition-colors">
                  <MapPin size={22} className="text-agave-gold" />
                </div>
                <div>
                  <h3 className="font-[var(--font-playfair)] text-lg text-agave-cream group-hover:text-agave-gold transition-colors">
                    Location
                  </h3>
                  <p className="text-agave-cream/60 text-sm font-[var(--font-inter)] mt-1">
                    1414 E Franklin Blvd
                    <br />
                    Gastonia, NC 28054
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+17048544848"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass rounded-2xl p-6 flex items-start gap-5 group cursor-pointer block"
              >
                <div className="w-12 h-12 rounded-full bg-agave-gold/10 flex items-center justify-center shrink-0 group-hover:bg-agave-gold/20 transition-colors">
                  <Phone size={22} className="text-agave-gold" />
                </div>
                <div>
                  <h3 className="font-[var(--font-playfair)] text-lg text-agave-cream group-hover:text-agave-gold transition-colors">
                    Phone
                  </h3>
                  <p className="text-agave-cream/60 text-sm font-[var(--font-inter)] mt-1">
                    (704) 854-4848
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="mailto:info@eatdrinkagave.com"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-6 flex items-start gap-5 group cursor-pointer block"
              >
                <div className="w-12 h-12 rounded-full bg-agave-gold/10 flex items-center justify-center shrink-0 group-hover:bg-agave-gold/20 transition-colors">
                  <Mail size={22} className="text-agave-gold" />
                </div>
                <div>
                  <h3 className="font-[var(--font-playfair)] text-lg text-agave-cream group-hover:text-agave-gold transition-colors">
                    Email
                  </h3>
                  <p className="text-agave-cream/60 text-sm font-[var(--font-inter)] mt-1">
                    info@eatdrinkagave.com
                  </p>
                </div>
              </motion.a>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <Clock size={22} className="text-agave-gold" />
                  <h3 className="font-[var(--font-playfair)] text-lg text-agave-cream">
                    Hours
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
              </motion.div>

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex gap-4"
              >
                <a
                  href="https://www.instagram.com/eatdrinkagave/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 glass rounded-full text-agave-gold hover:bg-agave-gold/10 transition-colors font-[var(--font-inter)] text-sm"
                >
                  <Instagram size={18} />
                  @eatdrinkagave
                </a>
                <a
                  href="https://www.facebook.com/EatDrinkAgave/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 glass rounded-full text-agave-gold hover:bg-agave-gold/10 transition-colors font-[var(--font-inter)] text-sm"
                >
                  <Facebook size={18} />
                  Facebook
                </a>
              </motion.div>
            </div>

            {/* Right - Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="relative rounded-2xl overflow-hidden border border-agave-gold/10 h-[400px] lg:h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3270.5!2d-81.1548!3d35.2621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8856e8a5a6da1f25%3A0x4d0f2b95f5b6e02d!2sAgave%20Mexican%20Restaurant!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Agave Mexican Restaurant location"
                />
              </div>
              <a
                href="https://maps.google.com/?q=1414+E+Franklin+Blvd+Gastonia+NC+28054"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
              >
                <Navigation size={16} />
                Get Directions
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
