"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Users, Truck, ChefHat, PartyPopper, Send } from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Custom Menus",
    description:
      "Tailored menus designed around your event, dietary needs, and preferences.",
  },
  {
    icon: Users,
    title: "Any Size Event",
    description:
      "From intimate gatherings of 10 to large celebrations of 300+, we scale to fit.",
  },
  {
    icon: Truck,
    title: "Pickup or Delivery",
    description:
      "We deliver and set up, or you can pick up — whatever works best for you.",
  },
  {
    icon: PartyPopper,
    title: "Full Service",
    description:
      "Corporate lunches, weddings, birthday parties, family reunions — we do it all.",
  },
];

export default function CateringPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "delivery",
    guestCount: "",
    budget: "",
    date: "",
    allergies: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Catering Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService Type: ${formData.serviceType}\nGuest Count: ${formData.guestCount}\nBudget: ${formData.budget}\nDate: ${formData.date}\nAllergies: ${formData.allergies}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@eatdrinkagave.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src="/images/hero-1.jpg"
          alt="Agave Catering"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0e0e0e]" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            Events & Celebrations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-[var(--font-playfair)] text-5xl md:text-7xl text-white"
          >
            <span className="italic text-agave-gold">Catering</span>
          </motion.h1>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-agave-cream mb-4">
              We&apos;d Love to Cater Your Next{" "}
              <span className="italic text-agave-gold">Event</span>
            </h2>
            <p className="text-agave-cream/60 font-[var(--font-inter)] max-w-2xl mx-auto">
              Bring the bold, authentic flavors of Agave to your celebration.
              Whether it&apos;s a corporate lunch, wedding, or backyard fiesta —
              we&apos;ve got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-agave-gold/10 flex items-center justify-center">
                  <f.icon size={22} className="text-agave-gold" />
                </div>
                <h3 className="font-[var(--font-playfair)] text-lg text-agave-cream mb-2">
                  {f.title}
                </h3>
                <p className="text-agave-cream/50 text-sm font-[var(--font-inter)]">
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-[var(--font-playfair)] text-3xl text-agave-cream mb-2">
                Request a <span className="italic text-agave-gold">Quote</span>
              </h2>
              <div className="divider-gold w-16 mx-auto mt-4" />
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-12 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-agave-gold/20 flex items-center justify-center">
                  <Send size={28} className="text-agave-gold" />
                </div>
                <h3 className="font-[var(--font-playfair)] text-2xl text-agave-cream mb-3">
                  Thank You!
                </h3>
                <p className="text-agave-cream/60 font-[var(--font-inter)]">
                  Your email client should open with the inquiry details.
                  We&apos;ll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Service Type
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          serviceType: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors"
                    >
                      <option value="delivery">Delivery</option>
                      <option value="pickup">Pickup</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Guest Count
                    </label>
                    <input
                      type="text"
                      value={formData.guestCount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          guestCount: e.target.value,
                        })
                      }
                      placeholder="Estimated number of guests"
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors placeholder:text-agave-cream/30"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Budget
                    </label>
                    <input
                      type="text"
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      placeholder="Approximate budget"
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors placeholder:text-agave-cream/30"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                      Allergies
                    </label>
                    <input
                      type="text"
                      value={formData.allergies}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          allergies: e.target.value,
                        })
                      }
                      placeholder="Any dietary restrictions"
                      className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors placeholder:text-agave-cream/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-agave-cream/70 text-sm font-[var(--font-inter)] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your event..."
                    className="w-full px-4 py-3 bg-white/5 border border-agave-gold/20 rounded-xl text-agave-cream font-[var(--font-inter)] focus:outline-none focus:border-agave-gold transition-colors placeholder:text-agave-cream/30 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
