export type CityId = "pune" | "bangalore";

export type ServiceId =
  | "flat-cleaning"
  | "bathroom-cleaning"
  | "kitchen-cleaning"
  | "bathroom-subscription";

export interface PackageAddon {
  id: string;
  name: string;
  price: number;
  note?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  isPricePlaceholder?: boolean;
  duration: string;
  tip?: string;
  scopeNote?: string;
  bundlePricing?: Record<number, number>;
  maxQuantity?: number;
  quantityUnitLabel?: { singular: string; plural: string };
  furnishing?: "unfurnished" | "furnished";
  bhk?: "1bhk" | "2bhk" | "3bhk" | "4bhk";
  addons?: PackageAddon[];
  inclusions: string[];
  exclusions?: string[];
  popular?: boolean;
}

export interface ServiceItem {
  id: ServiceId;
  name: string;
  shortName: string;
  description: string;
  startingPrice: number;
  priceUnit?: string;
  isPricePlaceholder?: boolean;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  packages: ServicePackage[];
}

export interface TrustMetric {
  id: string;
  value: string;
  label: string;
  isPlaceholder?: boolean;
}

export interface LocalityInfo {
  name: string;
  pincodes: string[];
}

export interface ReviewItem {
  id: string;
  customerName: string;
  locality: string;
  rating: number;
  serviceUsed: string;
  text: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export interface CityConfig {
  id: CityId;
  name: string;
  state: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  serviceableLocalities: LocalityInfo[];
  trustMetrics: TrustMetric[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
  contact: {
    phonePrimary: string;
    phoneSecondary: string;
    email: string;
    whatsappNumber: string;
  };
}

export interface BookingState {
  serviceId: ServiceId;
  packageId: string;
  pincodeOrLocality: string;
  serviceabilityStatus: "idle" | "checking" | "serviceable" | "unserviceable";
  matchedLocality?: string;
  selectedDate: string;
  selectedSlot: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  addressLine: string;
  promoCode: string;
  appliedDiscount: number;
}
