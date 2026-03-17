"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const menuCategories = [
  {
    name: "Appetizers",
    items: [
      {
        name: "Queso Fundido",
        description: "Melted cheese with chorizo, served with fresh tortillas",
      },
      {
        name: "Guacamole Fresco",
        description:
          "Made fresh tableside with ripe avocados, cilantro, onion, jalapeño & lime",
      },
      {
        name: "Elote",
        description:
          "Mexican street corn with mayo, cotija cheese, chili powder & lime",
      },
      {
        name: "Nachos Supreme",
        description:
          "Crispy tortilla chips loaded with beans, cheese, jalapeños, sour cream & guacamole",
      },
      {
        name: "Empanadas",
        description:
          "Crispy pastry filled with seasoned beef or chicken, served with salsa verde",
      },
    ],
  },
  {
    name: "Mexican Traditionals",
    items: [
      {
        name: "Carne Asada",
        description:
          "Grilled marinated skirt steak with rice, beans, guacamole, pico de gallo & tortillas",
      },
      {
        name: "Carnitas",
        description:
          "Slow-cooked pulled pork, crispy on the outside and tender inside, with all the fixings",
      },
      {
        name: "Pollo a la Plancha",
        description:
          "Grilled chicken breast marinated in citrus and spices, served with rice & beans",
      },
      {
        name: "Chile Relleno",
        description:
          "Roasted poblano pepper stuffed with cheese, battered & fried, topped with ranchero sauce",
      },
      {
        name: "Mole Poblano",
        description:
          "Tender chicken simmered in our rich, house-made mole sauce with over 20 ingredients",
      },
    ],
  },
  {
    name: "Birria & Lamb",
    items: [
      {
        name: "Birria Tacos",
        description:
          "Slow-braised lamb birria in handmade tortillas, served with consommé for dipping",
      },
      {
        name: "Birria Quesadillas",
        description:
          "Crispy cheese-crusted tortilla filled with birria lamb and melted Oaxaca cheese",
      },
      {
        name: "Birria Ramen",
        description:
          "Our signature birria consommé with ramen noodles, tender lamb, and fresh garnishes",
      },
    ],
  },
  {
    name: "Tacos",
    items: [
      {
        name: "Street Tacos",
        description:
          "Choice of carne asada, carnitas, al pastor, or chicken on double corn tortillas with onion & cilantro",
      },
      {
        name: "Fish Tacos",
        description:
          "Beer-battered fish with cabbage slaw, chipotle crema & pico de gallo",
      },
      {
        name: "Shrimp Tacos",
        description:
          "Grilled shrimp with mango salsa, avocado crema & pickled red onion",
      },
      {
        name: "Al Pastor Tacos",
        description:
          "Marinated pork with pineapple, onion, cilantro on handmade tortillas",
      },
    ],
  },
  {
    name: "Seafood",
    items: [
      {
        name: "Parrillada De Mariscos",
        description:
          "Sizzling platter of shrimp, fish, calamari & mussels with Mexican spices and fresh lime",
      },
      {
        name: "Camarones a la Diabla",
        description:
          "Shrimp sautéed in our fiery red chile diabla sauce, served with rice & beans",
      },
      {
        name: "Ceviche Mixto",
        description:
          "Fresh fish & shrimp cured in citrus with tomato, onion, cilantro, jalapeño & avocado",
      },
      {
        name: "Mojarra Frita",
        description:
          "Whole fried tilapia served with rice, salad, and tortillas",
      },
    ],
  },
  {
    name: "Enchiladas",
    items: [
      {
        name: "Enchiladas Verdes",
        description:
          "Three corn tortillas filled with chicken, topped with tangy tomatillo salsa verde & crema",
      },
      {
        name: "Enchiladas Rojas",
        description:
          "Three corn tortillas filled with your choice of protein, smothered in red chile sauce",
      },
      {
        name: "Enchiladas Suizas",
        description:
          "Chicken enchiladas topped with creamy tomatillo sauce and melted cheese",
      },
      {
        name: "Enchiladas de Mole",
        description:
          "Chicken enchiladas bathed in our rich, house-made mole sauce with sesame seeds",
      },
    ],
  },
  {
    name: "Fajitas",
    items: [
      {
        name: "Chicken Fajitas",
        description:
          "Sizzling grilled chicken with peppers & onions, served with rice, beans, tortillas & toppings",
      },
      {
        name: "Steak Fajitas",
        description:
          "Premium skirt steak grilled with peppers & onions, full fajita platter",
      },
      {
        name: "Shrimp Fajitas",
        description:
          "Jumbo shrimp grilled with peppers & onions, served sizzling hot",
      },
      {
        name: "Texas Fajitas",
        description:
          "The ultimate combo — steak, chicken & shrimp with all the fixings",
      },
    ],
  },
  {
    name: "Soups",
    items: [
      {
        name: "Pozole Rojo",
        description:
          "Traditional red pozole with hominy, pork, and all the garnishes",
      },
      {
        name: "Caldo de Res",
        description:
          "Hearty beef soup with vegetables, corn on the cob & fresh herbs",
      },
      {
        name: "Tortilla Soup",
        description:
          "Rich tomato broth with crispy tortilla strips, avocado, cheese & crema",
      },
    ],
  },
  {
    name: "Drinks & Cocktails",
    items: [
      {
        name: "Classic Margarita",
        description:
          "Premium tequila, fresh lime juice & agave nectar — on the rocks or frozen",
      },
      {
        name: "Spicy Mango Margarita",
        description:
          "Mango purée, jalapeño-infused tequila, lime juice with a Tajín rim",
      },
      {
        name: "Paloma",
        description: "Tequila, grapefruit soda, fresh lime & a salted rim",
      },
      {
        name: "Michelada",
        description:
          "Mexican beer with lime, Clamato, hot sauce & Worcestershire on ice",
      },
      {
        name: "Horchata",
        description:
          "Traditional rice milk drink with cinnamon and vanilla — refreshing & creamy",
      },
      {
        name: "Agua Fresca",
        description:
          "Fresh fruit water — Jamaica (hibiscus), tamarind, or seasonal fruit",
      },
    ],
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(
    menuCategories[0].name
  );

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src="/images/hero-seafood.jpg"
          alt="Agave Menu"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0e0e0e]" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-agave-gold uppercase tracking-[0.3em] text-xs font-[var(--font-inter)] mb-4"
          >
            Explore Our Flavors
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[var(--font-playfair)] text-5xl md:text-7xl text-white"
          >
            Our <span className="italic text-agave-gold">Menu</span>
          </motion.h1>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {menuCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-5 py-2.5 rounded-full text-sm uppercase tracking-wider font-[var(--font-inter)] transition-all duration-300 ${
                  activeCategory === cat.name
                    ? "bg-agave-gold text-agave-charcoal font-semibold"
                    : "border border-agave-gold/20 text-agave-cream/60 hover:border-agave-gold/50 hover:text-agave-cream"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          {menuCategories.map(
            (cat) =>
              activeCategory === cat.name && (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-agave-cream text-center mb-4">
                    {cat.name}
                  </h2>
                  <div className="divider-gold w-16 mx-auto mb-12" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="group border-b border-agave-gold/5 pb-6"
                      >
                        <div className="flex justify-between items-baseline gap-4">
                          <h3 className="font-[var(--font-playfair)] text-xl text-agave-cream group-hover:text-agave-gold transition-colors">
                            {item.name}
                          </h3>
                          <div className="flex-1 border-b border-dotted border-agave-gold/20 min-w-[40px] translate-y-[-4px]" />
                        </div>
                        <p className="text-agave-cream/50 text-sm font-[var(--font-inter)] mt-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
          )}

          {/* Order CTA */}
          <div className="text-center mt-16">
            <p className="text-agave-cream/50 text-sm font-[var(--font-inter)] mb-6">
              Prices available on our ordering platform. Lunch specials available
              Tuesday–Friday, 11am–3pm.
            </p>
            <a
              href="https://www.eatdrinkagave.com/s/order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-agave-gold text-agave-charcoal font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-agave-cream transition-all duration-300 font-[var(--font-inter)]"
            >
              Order Online for Prices & Availability
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
