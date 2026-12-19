import { CityConfig, CityId, PackageAddon, ServicePackage } from "@/pune/types/booking";
import {
  BASIC_WASHROOM_BUNDLE_PRICING,
  DEEP_WASHROOM_BUNDLE_PRICING,
} from "@/lib/bundlePricing";

const EMPTY_FURNITURE_WARNING = "Please empty all furniture before the service.";

const getFurnishedAddons = (windowPrice: number): PackageAddon[] => [
  { id: "window-tracks", name: "Window & tracks cleaning", price: windowPrice },
  { id: "chimney-deep", name: "Chimney deep cleaning", price: 299 },
  { id: "kitchen-exhaust", name: "Kitchen exhaust deep cleaning", price: 99 },
  {
    id: "furniture-interior",
    name: "Furniture interior cleaning",
    price: 499,
    note: EMPTY_FURNITURE_WARNING,
  },
];

const getUnfurnishedAddons = (windowPrice: number): PackageAddon[] => [
  { id: "window-tracks", name: "Window & tracks cleaning", price: windowPrice },
  { id: "chimney-deep", name: "Chimney deep cleaning", price: 299 },
  {
    id: "kitchen-interior",
    name: "Kitchen interior cleaning",
    price: 499,
    note: EMPTY_FURNITURE_WARNING,
  },
];

const getFurnishedInclusions = (roomsLabel: string, bathLabel: string): string[] => [
  "Note: Ladder and bucket should be provided by the customer",
  `Deep cleaning of living room, ${roomsLabel}, kitchen, ${bathLabel} & balcony`,
  "Floor sweeping, mopping & hand scrubbing machine wherever required",
  "Dusting of ceilings, fans, switchboards & light fixtures",
  "Kitchen slab, tiles, sink",
  "Bathroom deep cleaning including toilet seat, washbasin, taps & tiles",
  "Side walls, partition glass & stain removal",
  "Cleaning inside cabinets and drawers (must be emptied beforehand)",
];

const getUnfurnishedInclusions = (roomsLabel: string, bathLabel: string): string[] => [
  "Note: Ladder and bucket should be provided by the customer",
  `Deep cleaning of living room, ${roomsLabel}, kitchen, ${bathLabel} & balcony`,
  "Floor sweeping, mopping & hand scrubbing machine wherever required",
  "Dusting of ceilings, fans, switchboards & light fixtures",
  "Kitchen slab, tiles, sink",
  "Bathroom deep cleaning including toilet seat, washbasin, taps & tiles",
  "Side walls, partition glass & stain removal",
];

const FURNISHED_EXCLUSIONS: string[] = [
  "Glue, paint stain or sticker removal",
  "Terrace cleaning or inaccessible areas",
  "Wet wiping of walls & ceilings",
  "Window, tracks & mirror cleaning",
  "Acid damage, permanent stains, or etched surfaces",
  "Cement and Paint Marks",
];

const UNFURNISHED_EXCLUSIONS: string[] = [
  "Furnished interiors and furniture cleaning",
  ...FURNISHED_EXCLUSIONS,
];

const BATHROOM_ADDONS: PackageAddon[] = [
  { id: "exhaust-fan", name: "Exhaust fan cleaning", price: 49 },
  { id: "partition-glass", name: "Partition/Shower glass cleaning", price: 49 },
];

const KITCHEN_ADDONS: PackageAddon[] = [
  { id: "exhaust-fan", name: "Exhaust fan cleaning", price: 99 },
  { id: "chimney-deep", name: "Chimney deep cleaning", price: 299 },
];

function createBathroomPackages(idPrefix = "bath"): ServicePackage[] {
  return [
    {
      id: `${idPrefix}-deep`,
      name: "Deep Washroom Cleaning",
      subtitle:
        "Machine-based deep cleaning. May be affected due to heavy rainfall and necessary safety precautions for our team.",
      price: 389,
      originalPrice: 699,
      duration: "1 hr",
      popular: true,
      tip: "Add 1 more washroom for only +₹210 extra! (2 for ₹599)",
      bundlePricing: DEEP_WASHROOM_BUNDLE_PRICING,
      maxQuantity: 10,
      quantityUnitLabel: { singular: "washroom", plural: "washrooms" },
      addons: BATHROOM_ADDONS,
      inclusions: [
        "Full washroom cleaning including toilet seat (inside and outside)",
        "Deep floor clean, sink, tiles, taps, mirrors",
        "Heavy stain and hard water deposit removal from tiles, fittings, and grout lines",
        "Buffing machine used for deep floor scrubbing",
        "Disinfection of all touchpoints — handles, taps, and flush areas",
      ],
      exclusions: [
        "Acid damage, permanent stains, or etched surfaces",
        "Ceiling cleaning",
        "Shower glass cleaning",
        "Heavy mineral restoration",
        "Cement and Paint Marks",
      ],
    },
    {
      id: `${idPrefix}-basic`,
      name: "Basic Washroom Cleaning",
      subtitle:
        "Quick and essential cleaning without machines — ideal for daily upkeep.",
      price: 189,
      originalPrice: 399,
      duration: "30 mins",
      tip: "Add 1 more washroom for only +₹189 extra! (2 for ₹378)",
      bundlePricing: BASIC_WASHROOM_BUNDLE_PRICING,
      maxQuantity: 10,
      quantityUnitLabel: { singular: "washroom", plural: "washrooms" },
      addons: BATHROOM_ADDONS,
      inclusions: [
        "Toilet seat cleaning (inside & outside)",
        "Washbasin cleaning",
      ],
      exclusions: [
        "Machine cleaning",
        "Hard stain removal",
        "Shower marks and glass cleaning",
        "Tile scrubbing, floor scrubbing",
        "Acid damage, permanent stains, or etched surfaces",
        "Cement and Paint Marks",
      ],
    },
  ];
}

function createKitchenPackages(idPrefix = "kitchen"): ServicePackage[] {
  return [
    {
      id: `${idPrefix}-deep`,
      name: "Basic Kitchen Deep Cleaning",
      subtitle:
        "Thorough oil, grease & hygiene-focused cleaning for empty kitchens.",
      price: 499,
      originalPrice: 1299,
      duration: "1-2 hrs",
      addons: KITCHEN_ADDONS,
      inclusions: [
        "Deep cleaning of kitchen platform & slab",
        "Sink & drainage area cleaning",
        "Tiles / backsplash degreasing and scrubbing",
        "Floor deep cleaning and mopping",
      ],
      exclusions: [
        "Kitchen trolleys and cabinets (inside & outside)",
        "Appliance interior cleaning (oven, microwave, refrigerator, etc.)",
        "Stove, chimney exterior or interior cleaning",
        "Acid damage, permanent stains, or etched surfaces",
        "Repair, polishing, or replacement work",
      ],
    },
    {
      id: `${idPrefix}-modular`,
      name: "Modular Kitchen Deep Cleaning",
      subtitle:
        "Intensive removal of oil, grease, and food residue from modular kitchens (Upto 7 Cabinets/Trollies).",
      price: 1099,
      originalPrice: 1999,
      duration: "2-3 hrs",
      popular: true,
      scopeNote: "Empty Kitchen required before service.",
      addons: KITCHEN_ADDONS,
      inclusions: [
        "Platform & slab deep cleaning",
        "Sink & drainage area cleaning",
        "Tiles / backsplash degreasing",
        "Cabinet/trolley cleaning (inside & outside)",
        "If the kitchen trolley is removable, we will remove, clean, and refit it",
        "Floor cleaning",
      ],
      exclusions: [
        "Empty Kitchen required before service. Appliance interior",
        "Stove, chimney exterior cleaning",
        "Acid damage, permanent stains, or etched surfaces",
      ],
    },
    {
      id: `${idPrefix}-large`,
      name: "Large Kitchen Deep Cleaning",
      subtitle:
        "Comprehensive deep cleaning for large kitchens with more than 7 cabinets — intensive degreasing & deep cleaning for spacious kitchens.",
      price: 1699,
      originalPrice: 2499,
      duration: "3-4 hrs",
      scopeNote: "Empty Kitchen required before service.",
      addons: KITCHEN_ADDONS,
      inclusions: [
        "Deep cleaning of kitchen platform & slab",
        "Sink & drainage area cleaning",
        "Tiles / backsplash degreasing and scrubbing",
        "Floor deep cleaning and mopping",
        "Kitchen trolleys/cabinets (inside & outside)",
      ],
      exclusions: [
        "Empty Kitchen required before service. Appliance interior cleaning (oven, microwave, refrigerator, etc.)",
        "Stove, chimney exterior or interior cleaning",
        "Acid damage, permanent stains, or etched surfaces",
        "Repair, polishing, or replacement work",
      ],
    },
  ];
}

function createFlatPackages(idPrefix = "flat"): ServicePackage[] {
  return [
    {
      id: `${idPrefix}-1bhk-unfurnished`,
      name: "1 BHK Flat Cleaning (Unfurnished)",
      subtitle: "Thorough deep cleaning for unfurnished 1 BHK flats.",
      price: 1499,
      originalPrice: 2499,
      duration: "3 hrs",
      furnishing: "unfurnished",
      bhk: "1bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getUnfurnishedAddons(499),
      inclusions: getUnfurnishedInclusions("bedroom", "bathroom"),
      exclusions: UNFURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-1bhk-furnished`,
      name: "1 BHK Flat Cleaning (Fully Furnished)",
      subtitle: "Thorough deep cleaning for fully furnished 1 BHK flats.",
      price: 2199,
      originalPrice: 2999,
      duration: "4 hrs",
      furnishing: "furnished",
      bhk: "1bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getFurnishedAddons(499),
      inclusions: getFurnishedInclusions("bedroom", "bathroom"),
      exclusions: FURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-2bhk-unfurnished`,
      name: "2 BHK Flat Cleaning (Unfurnished)",
      subtitle: "Thorough deep cleaning for unfurnished 2 BHK flats.",
      price: 2499,
      originalPrice: 3999,
      duration: "4.5 hrs",
      furnishing: "unfurnished",
      bhk: "2bhk",
      popular: true,
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getUnfurnishedAddons(499),
      inclusions: getUnfurnishedInclusions("2 bedrooms", "bathrooms"),
      exclusions: UNFURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-2bhk-furnished`,
      name: "2 BHK Flat Cleaning (Fully Furnished)",
      subtitle: "Thorough deep cleaning for fully furnished 2 BHK flats.",
      price: 3499,
      originalPrice: 4999,
      duration: "5.5 hrs",
      furnishing: "furnished",
      bhk: "2bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getFurnishedAddons(499),
      inclusions: getFurnishedInclusions("2 bedrooms", "bathrooms"),
      exclusions: FURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-3bhk-unfurnished`,
      name: "3 BHK Flat Cleaning (Unfurnished)",
      subtitle: "Thorough deep cleaning for unfurnished 3 BHK flats.",
      price: 3799,
      originalPrice: 5499,
      duration: "6 hrs",
      furnishing: "unfurnished",
      bhk: "3bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getUnfurnishedAddons(499),
      inclusions: getUnfurnishedInclusions("3 bedrooms", "bathrooms"),
      exclusions: UNFURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-3bhk-furnished`,
      name: "3 BHK Flat Cleaning (Fully Furnished)",
      subtitle: "Thorough deep cleaning for fully furnished 3 BHK flats.",
      price: 3999,
      originalPrice: 6999,
      duration: "7 hrs",
      furnishing: "furnished",
      bhk: "3bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getFurnishedAddons(499),
      inclusions: getFurnishedInclusions("3 bedrooms", "bathrooms"),
      exclusions: FURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-4bhk-unfurnished`,
      name: "4 BHK Flat Cleaning (Unfurnished)",
      subtitle: "Thorough deep cleaning for unfurnished 4 BHK flats.",
      price: 4499,
      originalPrice: 6999,
      duration: "8 hrs",
      furnishing: "unfurnished",
      bhk: "4bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getUnfurnishedAddons(799),
      inclusions: getUnfurnishedInclusions("bedrooms", "bathrooms"),
      exclusions: UNFURNISHED_EXCLUSIONS,
    },
    {
      id: `${idPrefix}-4bhk-furnished`,
      name: "4 BHK Flat Cleaning (Fully Furnished)",
      subtitle: "Thorough deep cleaning for fully furnished 4 BHK flats.",
      price: 5499,
      originalPrice: 8999,
      duration: "9 hrs",
      furnishing: "furnished",
      bhk: "4bhk",
      scopeNote: "Ladder and bucket should be provided by the customer.",
      addons: getFurnishedAddons(799),
      inclusions: getFurnishedInclusions("bedrooms", "bathrooms"),
      exclusions: FURNISHED_EXCLUSIONS,
    },
  ];
}

export const CITIES: Record<CityId, CityConfig> = {
  pune: {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    heroHeadline: "Pune & Bangalore, Life's Too Short for a Messy Home.",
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
        packages: createFlatPackages("flat"),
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
        packages: createBathroomPackages("bath"),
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
        packages: createKitchenPackages("kitchen"),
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
          "Inclusions depend on the service and package you choose. For example, Deep Washroom Cleaning covers buffing machine floor scrubbing, hard-water stain removal, and touchpoint disinfection, while Flat Cleaning (Unfurnished & Fully Furnished) covers living room, bedrooms, kitchen, bathrooms, balcony, and floor scrubbing using a hand scrubbing machine wherever required. Full inclusions, exclusions, and optional add-ons are listed clearly before checkout.",
      },
      {
        id: "faq-3",
        question: "Do I need to arrange cleaning equipment?",
        answer:
          "No. Our trained professionals arrive equipped with the required cleaning tools, hand scrubbing machine (for flat cleaning wherever required), brushes, microfiber cloths, and eco-friendly cleaning solutions. For flat cleaning, we request you to provide a ladder and bucket along with access to water and electricity.",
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
          "A Basic Washroom Cleaning takes about 30 minutes, Deep Washroom Cleaning takes about 1 hour per bathroom, Kitchen Deep Cleaning takes 1 to 4 hours depending on kitchen size and cabinets, and Flat Cleaning takes 3 to 9 hours depending on home size (1–4 BHK) and furnishing.",
      },
      {
        id: "faq-7",
        question: "Are there any additional charges?",
        answer:
          "No hidden charges. The exact service price and final payable amount are shown transparently before you pay. Both Unfurnished and Fully Furnished flat packages are listed upfront, and any optional add-ons (such as window & tracks, chimney, exhaust, or interior cleaning) can be selected before checkout.",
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
        packages: createFlatPackages("blr-flat"),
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
        packages: createBathroomPackages("blr-bath"),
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
        packages: createKitchenPackages("blr-kitchen"),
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
          "Inclusions depend on the service and package you choose. For example, Deep Washroom Cleaning covers buffing machine floor scrubbing, hard-water stain removal, and touchpoint disinfection, while Flat Cleaning (Unfurnished & Fully Furnished) covers living room, bedrooms, kitchen, bathrooms, balcony, and floor scrubbing using a hand scrubbing machine wherever required. Full inclusions, exclusions, and optional add-ons are listed clearly before checkout.",
      },
      {
        id: "blr-faq-3",
        question: "Do I need to arrange cleaning equipment?",
        answer:
          "No. Our trained professionals arrive equipped with the required cleaning tools, hand scrubbing machine (for flat cleaning wherever required), brushes, microfiber cloths, and eco-friendly cleaning solutions. For flat cleaning, we request you to provide a ladder and bucket along with access to water and electricity.",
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
          "A Basic Washroom Cleaning takes about 30 minutes, Deep Washroom Cleaning takes about 1 hour per bathroom, Kitchen Deep Cleaning takes 1 to 4 hours depending on kitchen size and cabinets, and Flat Cleaning takes 3 to 9 hours depending on home size (1–4 BHK) and furnishing.",
      },
      {
        id: "blr-faq-7",
        question: "Are there any additional charges?",
        answer:
          "No hidden charges. The exact service price and final payable amount are shown transparently before you pay. Both Unfurnished and Fully Furnished flat packages are listed upfront, and any optional add-ons (such as window & tracks, chimney, exhaust, or interior cleaning) can be selected before checkout.",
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
