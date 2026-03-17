import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-agave-charcoal border-t border-agave-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo.jpg"
              alt="Agave"
              width={80}
              height={80}
              className="rounded-full border-2 border-agave-gold/20 mb-4"
            />
            <p className="text-agave-cream/60 text-sm leading-relaxed font-[var(--font-inter)]">
              Gastonia&apos;s premier destination for authentic Mexican cuisine.
              Bold flavors, fresh ingredients, unforgettable experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-agave-gold font-[var(--font-playfair)] text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 font-[var(--font-inter)]">
              {[
                { href: "/menu", label: "Menu" },
                { href: "/catering", label: "Catering" },
                { href: "/contact", label: "Contact" },
                {
                  href: "https://www.eatdrinkagave.com/s/order",
                  label: "Order Online",
                  external: true,
                },
                {
                  href: "https://www.eatdrinkagave.com/gift-cards",
                  label: "Gift Cards",
                  external: true,
                },
              ].map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-agave-cream/60 hover:text-agave-gold text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-agave-cream/60 hover:text-agave-gold text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-agave-gold font-[var(--font-playfair)] text-lg mb-4">
              Contact
            </h4>
            <ul className="space-y-3 font-[var(--font-inter)]">
              <li className="flex items-start gap-3 text-agave-cream/60 text-sm">
                <MapPin size={16} className="text-agave-gold mt-0.5 shrink-0" />
                <span>
                  1414 E Franklin Blvd
                  <br />
                  Gastonia, NC 28054
                </span>
              </li>
              <li>
                <a
                  href="tel:+17048544848"
                  className="flex items-center gap-3 text-agave-cream/60 hover:text-agave-gold text-sm transition-colors"
                >
                  <Phone size={16} className="text-agave-gold shrink-0" />
                  (704) 854-4848
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@eatdrinkagave.com"
                  className="flex items-center gap-3 text-agave-cream/60 hover:text-agave-gold text-sm transition-colors"
                >
                  <Mail size={16} className="text-agave-gold shrink-0" />
                  info@eatdrinkagave.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-agave-gold font-[var(--font-playfair)] text-lg mb-4">
              Hours
            </h4>
            <ul className="space-y-2 font-[var(--font-inter)] text-sm text-agave-cream/60 mb-6">
              <li className="flex justify-between">
                <span>Monday</span>
                <span className="text-agave-red">Closed</span>
              </li>
              <li className="flex justify-between">
                <span>Tue - Sun</span>
                <span>11am - 9pm</span>
              </li>
            </ul>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/eatdrinkagave/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-agave-gold/30 flex items-center justify-center text-agave-gold hover:bg-agave-gold hover:text-agave-charcoal transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/EatDrinkAgave/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-agave-gold/30 flex items-center justify-center text-agave-gold hover:bg-agave-gold hover:text-agave-charcoal transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider-gold mt-12 mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-agave-cream/40 text-xs font-[var(--font-inter)]">
            &copy; {new Date().getFullYear()} Agave Mexican Restaurant. All rights reserved.
          </p>
          <p className="text-agave-cream/40 text-xs font-[var(--font-inter)]">
            1414 E Franklin Blvd, Gastonia, NC 28054 &middot; (704) 854-4848
          </p>
        </div>
      </div>
    </footer>
  );
}
