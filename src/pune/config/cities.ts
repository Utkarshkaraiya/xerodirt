import { CityConfig, CityId } from "@/pune/types/booking";

export const CITIES: Record<CityId, CityConfig> = {
  pune: {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    heroHeadline: "Pune, Don't Let Dust Become Your Permanent Roommate.",
    heroSubheadline:
      "Your home deserves more than a quick clean. Get professional home cleaning by trained experts and spend your weekends doing what you actually love.",
    heroImage: "/images/hero-apartment.jpg",
    heroImageAlt:
      "Bright, sunlit modern Pune apartment living room freshly cleaned by XeroDirt",
    serviceableLocalities: [
      { name: "Baner", pincodes: ["411045", "411021"] },
      { name: "Wakad", pincodes: ["411057", "411033"] },
      { name: "Hinjewadi", pincodes: ["411057", "411027"] },
      { name: "Kharadi", pincodes: ["411014"] },
      { name: "Viman Nagar", pincodes: ["411014"] },
      { name: "Hadapsar", pincodes: ["411028", "411013"] },
      { name: "Aundh", pincodes: ["411007"] },
      { name: "Kothrud", pincodes: ["411038"] },
    ],
    trustMetrics: [
      {
        id: "homes",
        value: "5,000+",
        label: "Homes Cleaned",
      },
      {
        id: "rating",
        value: "4.9★",
        label: "Google Rating",
      },
      {
        id: "pros",
        value: "50+",
        label: "Trained Professionals",
      },
      {
        id: "experience",
        value: "3+ Years",
        label: "Serving Urban Homes",
      },
    ],
    services: [
      {
        id: "flat-cleaning",
        name: "Flat Cleaning",
        shortName: "Flat Cleaning",
        description:
          "Give your home a complete refresh with professional cleaning.",
        startingPrice: 1499,
        image: "/images/service-flat.jpg",
        imageAlt: "Spotless modern Indian 2BHK apartment interior",
        ctaLabel: "Book Flat Cleaning",
        packages: [
          {
            id: "flat-1bhk",
            name: "1 BHK Flat Deep Cleaning",
            subtitle: "Best for unfurnished / move-in 1 BHK flats",
            price: 1499,
            duration: "3 – 4 hours",
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Floor scrubbing & machine polishing across all rooms",
              "Bathroom & kitchen surface descaling and sanitization",
              "Window tracks, grilles, fans & switchboard wipe-down",
              "Balcony & utility area wash",
            ],
          },
          {
            id: "flat-2bhk",
            name: "2 BHK Flat Deep Cleaning",
            subtitle: "Complete refresh for 2 BHK apartments",
            price: 2499,
            duration: "4 – 5 hours",
            popular: true,
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Machine floor scrubbing & stain removal in all rooms",
              "2 bathrooms deep descaling & fixture polishing",
              "Kitchen platform, sink & external cabinet cleaning",
              "Windows, sliding tracks, ceiling fans & balconies",
            ],
          },
          {
            id: "flat-3bhk",
            name: "3 BHK Flat Deep Cleaning",
            subtitle: "Thorough multi-room cleaning for larger homes",
            price: 3499,
            duration: "5 – 7 hours",
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Full apartment floor machine scrubbing & detailing",
              "All bathrooms deep cleaned & sanitized",
              "Kitchen deep degreasing & platform sanitization",
              "Windows, grilles, wardrobes (external) & balconies",
            ],
          },
        ],
      },
      {
        id: "bathroom-cleaning",
        name: "Bathroom Cleaning",
        shortName: "Bathroom Cleaning",
        description:
          "Get rid of stubborn stains, dirt, and buildup with professional bathroom cleaning.",
        startingPrice: 189,
        priceUnit: "onwards",
        image: "/images/service-bathroom.jpg",
        imageAlt: "Sparkling clean modern Indian bathroom with glass partition",
        ctaLabel: "Book Bathroom Cleaning",
        packages: [
          {
            id: "bath-basic",
            name: "Basic Washroom Cleaning",
            subtitle: "Quick manual surface refresh (without machines)",
            price: 189,
            duration: "35 – 45 mins",
            inclusions: [
              "WC, washbasin & tap surface cleaning",
              "Floor mopping & drain clear-out",
              "Mirror & basic tile wipe-down",
            ],
          },
          {
            id: "bath-deep",
            name: "Deep Washroom Cleaning (Per Bathroom)",
            subtitle: "Machine-assisted hard water stain removal & sanitization",
            price: 389,
            duration: "60 mins",
            popular: true,
            inclusions: [
              "Single-disc machine tile & grout scrubbing",
              "Hard-water limescale removal from taps & glass partitions",
              "Exhaust fan, geyser exterior & door sanitization",
              "Eco-friendly disinfectant & odour neutralization",
            ],
          },
        ],
      },
      {
        id: "kitchen-cleaning",
        name: "Kitchen Cleaning",
        shortName: "Kitchen Cleaning",
        description:
          "Make your kitchen feel fresh, hygienic, and ready for everyday cooking.",
        startingPrice: 499,
        priceUnit: "onwards",
        image: "/images/service-kitchen.jpg",
        imageAlt: "Clean modern Indian modular kitchen with granite counter",
        ctaLabel: "Book Kitchen Cleaning",
        packages: [
          {
            id: "kitchen-deep",
            name: "Kitchen Deep Cleaning",
            subtitle: "Focused oil, grease & grime removal",
            price: 499,
            duration: "90 mins",
            inclusions: [
              "Gas stove, hob & burner degreasing",
              "Granite countertop, backsplash & sink descaling",
              "Chimney exterior & exhaust fan oil-layer removal",
              "Floor scrubbing & sanitization",
            ],
          },
          {
            id: "kitchen-modular",
            name: "Modular Kitchen Deep Cleaning",
            subtitle: "Up to 7 cabinets — interior & exterior detailing",
            price: 1199,
            duration: "2.5 – 3 hours",
            popular: true,
            inclusions: [
              "Up to 7 modular cabinets cleaned (exterior & accessible interior)",
              "Heavy grease removal from backsplash, hob & chimney",
              "Sink, drain & appliance exterior wipe-down",
              "Floor machine scrubbing & sanitization",
            ],
          },
          {
            id: "kitchen-large",
            name: "Large Kitchen Deep Cleaning",
            subtitle: "More than 7 cabinets + utility area",
            price: 1699,
            duration: "3.5 – 4 hours",
            inclusions: [
              "7+ modular cabinets & drawers detailed",
              "Full stove, chimney exterior & backsplash degreasing",
              "Dry balcony / utility sink & tile scrubbing",
              "Complete floor sanitization",
            ],
          },
        ],
      },
      {
        id: "bathroom-subscription",
        name: "Bathroom Subscription",
        shortName: "Bathroom Subscription",
        description:
          "Keep your bathrooms consistently clean with a convenient recurring service.",
        startingPrice: 599,
        priceUnit: "/ month",
        isPricePlaceholder: true,
        image: "/images/service-subscription.jpg",
        imageAlt: "Neatly organized modern Indian bathroom vanity with fresh towels",
        ctaLabel: "Explore Plans",
        packages: [
          {
            id: "sub-monthly-2x",
            name: "Monthly Upkeep Plan (2 Visits / Month)",
            subtitle: "Scheduled bi-weekly bathroom hygiene maintenance",
            price: 599,
            duration: "60 mins per visit",
            popular: true,
            scopeNote:
              "Editable subscription pricing — final plan details & multi-bathroom pricing confirmed per home configuration.",
            inclusions: [
              "2 scheduled deep washroom visits every month",
              "Prevents Pune hard-water limescale buildup",
              "Consistent slot priority with verified crew",
              "Flexible rescheduling via WhatsApp or dashboard",
            ],
          },
          {
            id: "sub-monthly-4x",
            name: "Weekly Care Plan (4 Visits / Month)",
            subtitle: "Weekly professional sanitization for busy households",
            price: 1099,
            isPricePlaceholder: true,
            duration: "60 mins per visit",
            scopeNote:
              "Editable placeholder pricing — update in src/config/cities.ts to match final subscription tariff.",
            inclusions: [
              "4 scheduled washroom cleanings every month",
              "Hard-water stain & soap-scum prevention",
              "Eco-friendly sanitizing solutions included",
              "Priority weekend slot availability",
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: "rev-1",
        customerName: "Sample Customer — Baner",
        locality: "Baner, Pune",
        rating: 5,
        serviceUsed: "Deep Washroom Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"The crew arrived right on time with their own scrubbing machine and removed months of hard-water stains from our bathroom glass and tiles.\"",
        isPlaceholder: true,
      },
      {
        id: "rev-2",
        customerName: "Sample Customer — Wakad",
        locality: "Wakad, Pune",
        rating: 5,
        serviceUsed: "Modular Kitchen Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"Booked on a Friday evening for Saturday morning. Transparent pricing, zero hidden charges, and the kitchen grease around our chimney is completely gone.\"",
        isPlaceholder: true,
      },
      {
        id: "rev-3",
        customerName: "Sample Customer — Kharadi",
        locality: "Kharadi, Pune",
        rating: 5,
        serviceUsed: "2 BHK Flat Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"Super polite, background-verified team. We didn't have to arrange a single brush or chemical—they handled everything smoothly.\"",
        isPlaceholder: true,
      },
      {
        id: "rev-4",
        customerName: "Sample Customer — Hinjewadi",
        locality: "Hinjewadi Phase 2, Pune",
        rating: 5,
        serviceUsed: "Bathroom Subscription",
        text: "[Placeholder Review] Replace with verified Google Review: \"The recurring bathroom plan has saved our weekends. Consistent quality every single visit.\"",
        isPlaceholder: true,
      },
    ],
    faqs: [
      {
        id: "faq-1",
        question: "What areas does XeroDirt currently serve in Pune?",
        answer:
          "XeroDirt currently serves major residential hubs across Pune including Baner, Wakad, Hinjewadi, Kharadi, Viman Nagar, Hadapsar, Aundh, and Kothrud. Enter your PIN code or locality in the booking section below to check instant availability.",
      },
      {
        id: "faq-2",
        question: "What is included in the cleaning service?",
        answer:
          "Inclusions depend on the service and package you choose. For example, Deep Washroom Cleaning covers machine tile scrubbing, hard-water stain removal, and fixture sanitization, while Flat Cleaning covers rooms, kitchen surfaces, bathrooms, windows, and balconies. Full package inclusions are listed clearly before checkout.",
      },
      {
        id: "faq-3",
        question: "Do I need to arrange cleaning equipment?",
        answer:
          "No. Our trained professionals arrive fully equipped with commercial-grade cleaning machines (for deep cleaning packages), brushes, microfiber cloths, and eco-friendly cleaning solutions. We only ask for basic access to water and electricity.",
      },
      {
        id: "faq-4",
        question: "How do I book a cleaning session?",
        answer:
          "You can book directly on this page in under two minutes: select your service and package, verify your Pune locality/PIN code, pick a convenient date and time slot, and complete your online payment.",
      },
      {
        id: "faq-5",
        question: "Can I select my preferred date and time?",
        answer:
          "Yes. During booking, you can choose your preferred date and an available morning, midday, or afternoon arrival slot.",
      },
      {
        id: "faq-6",
        question: "How long does the cleaning take?",
        answer:
          "A Deep Washroom Cleaning typically takes about 60 minutes per bathroom, Kitchen Deep Cleaning takes 90 minutes to 3.5 hours depending on cabinet count, and Flat Deep Cleaning takes 3 to 7 hours depending on home size.",
      },
      {
        id: "faq-7",
        question: "Are there any additional charges?",
        answer:
          "No hidden charges. The exact service price and final payable amount are shown transparently before you pay. Note that unfurnished flat packages and occupied furnished homes have separate scopes—any optional add-ons are always confirmed upfront.",
      },
      {
        id: "faq-8",
        question: "What happens if I am not satisfied with the service?",
        answer:
          "Your booking is covered by XeroDirt's satisfaction guarantee. If any covered area was missed, report it to our support team within the applicable re-clean window and we will arrange a re-clean at no extra cost. [Editable policy window placeholder]",
        isPlaceholder: true,
      },
      {
        id: "faq-9",
        question: "Can I reschedule my booking?",
        answer:
          "Yes, bookings can be rescheduled prior to the scheduled slot by contacting our Pune support team on WhatsApp or phone. [Editable rescheduling notice-period placeholder]",
        isPlaceholder: true,
      },
      {
        id: "faq-10",
        question: "How can I contact XeroDirt?",
        answer:
          "You can reach our Pune team via phone or WhatsApp at +91 84679 42643 / +91 75593 37336, or email us at info@xerodirt.com.",
      },
    ],
    contact: {
      phonePrimary: "+91 84679 42643",
      phoneSecondary: "+91 75593 37336",
      email: "info@xerodirt.com",
      whatsappNumber: "918467942643",
    },
  },

  bangalore: {
    id: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    heroHeadline: "Bangalore, Reclaim Your Weekends From Dust & Grime.",
    heroSubheadline:
      "Your home deserves more than a quick clean. Get professional home cleaning by trained experts and spend your weekends doing what you actually love.",
    heroImage: "/images/hero-apartment.jpg",
    heroImageAlt:
      "Bright, sunlit modern Bangalore apartment living room freshly cleaned by XeroDirt",
    serviceableLocalities: [
      { name: "Whitefield", pincodes: ["560066"] },
      { name: "Indiranagar", pincodes: ["560038"] },
      { name: "Koramangala", pincodes: ["560034", "560095"] },
      { name: "HSR Layout", pincodes: ["560102"] },
      { name: "Bellandur", pincodes: ["560103"] },
      { name: "Marathahalli", pincodes: ["560037"] },
      { name: "JP Nagar", pincodes: ["560078"] },
      { name: "Jayanagar", pincodes: ["560011", "560041"] },
      { name: "Electronic City", pincodes: ["560100"] },
      { name: "Hebbal", pincodes: ["560024"] },
    ],
    trustMetrics: [
      { id: "homes", value: "5,000+", label: "Homes Cleaned" },
      { id: "rating", value: "4.9★", label: "Google Rating" },
      { id: "pros", value: "50+", label: "Trained Professionals" },
      { id: "experience", value: "3+ Years", label: "Serving Urban Homes" },
    ],
    services: [
      {
        id: "flat-cleaning",
        name: "Flat Cleaning",
        shortName: "Flat Cleaning",
        description:
          "Give your home a complete refresh with professional cleaning.",
        startingPrice: 1499,
        image: "/images/service-flat.jpg",
        imageAlt: "Spotless modern Indian 2BHK apartment interior",
        ctaLabel: "Book Flat Cleaning",
        packages: [
          {
            id: "blr-flat-1bhk",
            name: "1 BHK Flat Deep Cleaning",
            subtitle: "Best for unfurnished / move-in 1 BHK flats",
            price: 1499,
            duration: "3 – 4 hours",
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Floor scrubbing & machine polishing across all rooms",
              "Bathroom & kitchen surface descaling and sanitization",
              "Window tracks, grilles, fans & switchboard wipe-down",
              "Balcony & utility area wash",
            ],
          },
          {
            id: "blr-flat-2bhk",
            name: "2 BHK Flat Deep Cleaning",
            subtitle: "Complete refresh for 2 BHK apartments",
            price: 2499,
            duration: "4 – 5 hours",
            popular: true,
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Machine floor scrubbing & stain removal in all rooms",
              "2 bathrooms deep descaling & fixture polishing",
              "Kitchen platform, sink & external cabinet cleaning",
              "Windows, sliding tracks, ceiling fans & balconies",
            ],
          },
          {
            id: "blr-flat-3bhk",
            name: "3 BHK Flat Deep Cleaning",
            subtitle: "Thorough multi-room cleaning for larger homes",
            price: 3499,
            duration: "5 – 7 hours",
            scopeNote:
              "Standard unfurnished flat scope. Occupied / furnished homes with heavy furniture may require a custom add-on.",
            inclusions: [
              "Full apartment floor machine scrubbing & detailing",
              "All bathrooms deep cleaned & sanitized",
              "Kitchen deep degreasing & platform sanitization",
              "Windows, grilles, wardrobes (external) & balconies",
            ],
          },
        ],
      },
      {
        id: "bathroom-cleaning",
        name: "Bathroom Cleaning",
        shortName: "Bathroom Cleaning",
        description:
          "Get rid of stubborn stains, dirt, and buildup with professional bathroom cleaning.",
        startingPrice: 189,
        priceUnit: "onwards",
        image: "/images/service-bathroom.jpg",
        imageAlt: "Sparkling clean modern Indian bathroom with glass partition",
        ctaLabel: "Book Bathroom Cleaning",
        packages: [
          {
            id: "blr-bath-basic",
            name: "Basic Washroom Cleaning",
            subtitle: "Quick manual surface refresh (without machines)",
            price: 189,
            duration: "35 – 45 mins",
            inclusions: [
              "WC, washbasin & tap surface cleaning",
              "Floor mopping & drain clear-out",
              "Mirror & basic tile wipe-down",
            ],
          },
          {
            id: "blr-bath-deep",
            name: "Deep Washroom Cleaning (Per Bathroom)",
            subtitle: "Machine-assisted hard water stain removal & sanitization",
            price: 389,
            duration: "60 mins",
            popular: true,
            inclusions: [
              "Single-disc machine tile & grout scrubbing",
              "Hard-water limescale removal from taps & glass partitions",
              "Exhaust fan, geyser exterior & door sanitization",
              "Eco-friendly disinfectant & odour neutralization",
            ],
          },
        ],
      },
      {
        id: "kitchen-cleaning",
        name: "Kitchen Cleaning",
        shortName: "Kitchen Cleaning",
        description:
          "Make your kitchen feel fresh, hygienic, and ready for everyday cooking.",
        startingPrice: 499,
        priceUnit: "onwards",
        image: "/images/service-kitchen.jpg",
        imageAlt: "Clean modern Indian modular kitchen with granite counter",
        ctaLabel: "Book Kitchen Cleaning",
        packages: [
          {
            id: "blr-kitchen-deep",
            name: "Kitchen Deep Cleaning",
            subtitle: "Focused oil, grease & grime removal",
            price: 499,
            duration: "90 mins",
            inclusions: [
              "Gas stove, hob & burner degreasing",
              "Granite countertop, backsplash & sink descaling",
              "Chimney exterior & exhaust fan oil-layer removal",
              "Floor scrubbing & sanitization",
            ],
          },
          {
            id: "blr-kitchen-modular",
            name: "Modular Kitchen Deep Cleaning",
            subtitle: "Up to 7 cabinets — interior & exterior detailing",
            price: 1199,
            duration: "2.5 – 3 hours",
            popular: true,
            inclusions: [
              "Up to 7 modular cabinets cleaned (exterior & accessible interior)",
              "Heavy grease removal from backsplash, hob & chimney",
              "Sink, drain & appliance exterior wipe-down",
              "Floor machine scrubbing & sanitization",
            ],
          },
          {
            id: "blr-kitchen-large",
            name: "Large Kitchen Deep Cleaning",
            subtitle: "More than 7 cabinets + utility area",
            price: 1699,
            duration: "3.5 – 4 hours",
            inclusions: [
              "7+ modular cabinets & drawers detailed",
              "Full stove, chimney exterior & backsplash degreasing",
              "Utility balcony / sink & tile scrubbing",
              "Complete floor sanitization",
            ],
          },
        ],
      },
      {
        id: "bathroom-subscription",
        name: "Bathroom Subscription",
        shortName: "Bathroom Subscription",
        description:
          "Keep your bathrooms consistently clean with a convenient recurring service.",
        startingPrice: 599,
        priceUnit: "/ month",
        isPricePlaceholder: true,
        image: "/images/service-subscription.jpg",
        imageAlt: "Neatly organized modern Indian bathroom vanity with fresh towels",
        ctaLabel: "Explore Plans",
        packages: [
          {
            id: "blr-sub-monthly-2x",
            name: "Monthly Upkeep Plan (2 Visits / Month)",
            subtitle: "Scheduled bi-weekly bathroom hygiene maintenance",
            price: 599,
            duration: "60 mins per visit",
            popular: true,
            scopeNote:
              "Editable subscription pricing — final plan details & multi-bathroom pricing confirmed per home configuration.",
            inclusions: [
              "2 scheduled deep washroom visits every month",
              "Prevents Bangalore hard-water limescale buildup",
              "Consistent slot priority with verified crew",
              "Flexible rescheduling via WhatsApp or dashboard",
            ],
          },
          {
            id: "blr-sub-monthly-4x",
            name: "Weekly Care Plan (4 Visits / Month)",
            subtitle: "Weekly professional sanitization for busy households",
            price: 1099,
            isPricePlaceholder: true,
            duration: "60 mins per visit",
            scopeNote:
              "Editable placeholder pricing — update in src/pune/config/cities.ts to match final subscription tariff.",
            inclusions: [
              "4 scheduled washroom cleanings every month",
              "Hard-water stain & soap-scum prevention",
              "Eco-friendly sanitizing solutions included",
              "Priority weekend slot availability",
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: "blr-rev-1",
        customerName: "Sample Customer — Indiranagar",
        locality: "Indiranagar, Bangalore",
        rating: 5,
        serviceUsed: "Deep Washroom Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"The crew arrived right on time with their own scrubbing machine and removed months of borewell hard-water stains from our bathroom glass and tiles.\"",
        isPlaceholder: true,
      },
      {
        id: "blr-rev-2",
        customerName: "Sample Customer — Whitefield",
        locality: "Whitefield, Bangalore",
        rating: 5,
        serviceUsed: "Modular Kitchen Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"Booked on a Friday evening for Saturday morning. Transparent pricing, zero hidden charges, and the kitchen grease around our chimney is completely gone.\"",
        isPlaceholder: true,
      },
      {
        id: "blr-rev-3",
        customerName: "Sample Customer — HSR Layout",
        locality: "HSR Layout, Bangalore",
        rating: 5,
        serviceUsed: "2 BHK Flat Cleaning",
        text: "[Placeholder Review] Replace with verified Google Review: \"Super polite, background-verified team. We didn't have to arrange a single brush or chemical—they handled everything smoothly.\"",
        isPlaceholder: true,
      },
      {
        id: "blr-rev-4",
        customerName: "Sample Customer — Koramangala",
        locality: "Koramangala, Bangalore",
        rating: 5,
        serviceUsed: "Bathroom Subscription",
        text: "[Placeholder Review] Replace with verified Google Review: \"The recurring bathroom plan has saved our weekends. Consistent quality every single visit.\"",
        isPlaceholder: true,
      },
    ],
    faqs: [
      {
        id: "blr-faq-1",
        question: "What areas does XeroDirt currently serve in Bangalore?",
        answer:
          "XeroDirt currently serves major residential hubs across Bangalore including Whitefield, Indiranagar, Koramangala, HSR Layout, Bellandur, Marathahalli, JP Nagar, Jayanagar, Electronic City, and Hebbal. Enter your PIN code or locality in the booking section below to check instant availability.",
      },
      {
        id: "blr-faq-2",
        question: "What is included in the cleaning service?",
        answer:
          "Inclusions depend on the service and package you choose. For example, Deep Washroom Cleaning covers machine tile scrubbing, hard-water stain removal, and fixture sanitization, while Flat Cleaning covers rooms, kitchen surfaces, bathrooms, windows, and balconies. Full package inclusions are listed clearly before checkout.",
      },
      {
        id: "blr-faq-3",
        question: "Do I need to arrange cleaning equipment?",
        answer:
          "No. Our trained professionals arrive fully equipped with commercial-grade cleaning machines (for deep cleaning packages), brushes, microfiber cloths, and eco-friendly cleaning solutions. We only ask for basic access to water and electricity.",
      },
      {
        id: "blr-faq-4",
        question: "How do I book a cleaning session?",
        answer:
          "You can book directly on this page in under two minutes: select your service and package, verify your Bangalore locality/PIN code, pick a convenient date and time slot, and complete your online payment.",
      },
      {
        id: "blr-faq-5",
        question: "Can I select my preferred date and time?",
        answer:
          "Yes. During booking, you can choose your preferred date and an available morning, midday, or afternoon arrival slot.",
      },
      {
        id: "blr-faq-6",
        question: "How long does the cleaning take?",
        answer:
          "A Deep Washroom Cleaning typically takes about 60 minutes per bathroom, Kitchen Deep Cleaning takes 90 minutes to 3.5 hours depending on cabinet count, and Flat Deep Cleaning takes 3 to 7 hours depending on home size.",
      },
      {
        id: "blr-faq-7",
        question: "Are there any additional charges?",
        answer:
          "No hidden charges. The exact service price and final payable amount are shown transparently before you pay. Note that unfurnished flat packages and occupied furnished homes have separate scopes—any optional add-ons are always confirmed upfront.",
      },
      {
        id: "blr-faq-8",
        question: "What happens if I am not satisfied with the service?",
        answer:
          "Your booking is covered by XeroDirt's satisfaction guarantee. If any covered area was missed, report it to our support team within the applicable re-clean window and we will arrange a re-clean at no extra cost. [Editable policy window placeholder]",
        isPlaceholder: true,
      },
      {
        id: "blr-faq-9",
        question: "Can I reschedule my booking?",
        answer:
          "Yes, bookings can be rescheduled prior to the scheduled slot by contacting our Bangalore support team on WhatsApp or phone. [Editable rescheduling notice-period placeholder]",
        isPlaceholder: true,
      },
      {
        id: "blr-faq-10",
        question: "How can I contact XeroDirt?",
        answer:
          "You can reach our Bangalore team via phone or WhatsApp at +91 84679 42643 / +91 75593 37336, or email us at info@xerodirt.com.",
      },
    ],
    contact: {
      phonePrimary: "+91 84679 42643",
      phoneSecondary: "+91 75593 37336",
      email: "info@xerodirt.com",
      whatsappNumber: "918467942643",
    },
  },
};
