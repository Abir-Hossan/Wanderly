import { homeDestinations, homePackages, homeStories, homeTestimonials } from "./home-content";
import { images, type WanderlyImage } from "./images";

const destinationDetails = {
  bali: { category: "Culture", experiences: ["Walk the Ubud rice terraces", "Visit a water temple", "Spend a quiet morning on the coast"], extras: [images.package_bali_ubud_card] },
  switzerland: { category: "Scenic Rail", experiences: ["Ride across an alpine viaduct", "Walk a lakefront trail", "Visit a mountain village"], extras: [images.package_swiss_alpine_card] },
  maldives: { category: "Island Escape", experiences: ["Snorkel a house reef with a guide", "Visit an inhabited island", "Watch the sunset from a lagoon"], extras: [] },
  japan: { category: "Culture", experiences: ["Explore Kyoto temple gardens", "Take a ferry to Naoshima", "Stay in a traditional ryokan"], extras: [images.package_kyoto_naoshima_card] },
  thailand: { category: "Adventure", experiences: ["Take a long-tail boat through the Andaman islands", "Explore Chiang Mai's old town", "Visit a night market"], extras: [] },
  iceland: { category: "Adventure", experiences: ["Walk beside south-coast waterfalls", "Visit a black-sand beach", "See the glacier lagoon"], extras: [] },
} satisfies Record<string, { category: string; experiences: string[]; extras: WanderlyImage[] }>;

const regionFilters = { bali: "Asia", switzerland: "Europe", maldives: "Islands", japan: "Asia", thailand: "Asia", iceland: "Nordics" } as const;

export const destinations = homeDestinations.map((item) => ({
  ...item, ...destinationDetails[item.id], regionFilter: regionFilters[item.id], price: Number(item.samplePrice.replace(/[^0-9]/g, "")),
}));

const shared = {
  included: ["Handpicked accommodation", "Local transfers listed in the itinerary", "Daily breakfast", "Regional trip support"],
  excluded: ["International flights", "Travel insurance", "Meals and activities outside the itinerary"],
};

const tripDetails = {
  "kyoto-naoshima": {
    destination: "japan", pace: "Moderate", category: "Culture", price: 289000, fee: 12000,
    itinerary: ["Arrive in Kyoto", "Explore Kyoto's eastern hills", "Tea tasting and a neighborhood walk", "Walk the Kurama cedar trail", "Unwind at a ryokan and onsen", "Cross the Seto Inland Sea", "Visit Naoshima's art sites", "Explore Teshima", "Return to Kyoto", "Depart from Kyoto"],
  },
  "alpine-lakes-rail": {
    destination: "switzerland", pace: "Easy", category: "Scenic Rail", price: 312000, fee: 0,
    itinerary: ["Arrive in Zurich", "Explore Lucerne", "Cross the Alps by scenic train", "Explore an alpine village", "Follow a lakefront trail", "Take a regional railway excursion", "Return toward Zurich", "Depart from Zurich"],
  },
  "ubud-coastal-reefs": {
    destination: "bali", pace: "Relaxed", category: "Island Escape", price: 174000, fee: 0,
    itinerary: ["Arrive in Bali and transfer to Ubud", "Explore the rice terraces", "Visit a water temple", "Spend a free day in Ubud", "Transfer to the coast", "Snorkel with a local guide", "Explore a coastal village", "Spend an open day by the reef", "Depart from Bali"],
  },
};

const otherTrips = [
  {
    id: "maldives-atoll-escape", title: "Maldives Atoll Escape", destination: "maldives", location: "Maldives",
    duration: "6 nights · 7 days", days: 7, price: 345000, fee: 0, samplePrice: "$3,450", rating: "4.9 (74)", pace: "Easy", category: "Island Escape",
    image: images.destination_maldives_card, overview: "Settle into an atoll stay with a guided reef visit and time on the lagoon.",
    itinerary: ["Arrive in Malé", "Explore the house reef", "Join a guided snorkel", "Visit a local island", "Spend a free day on the lagoon", "Take a sunset boat trip", "Transfer to Malé for departure"],
  },
  {
    id: "andaman-chiang-mai", title: "Andaman & Chiang Mai", destination: "thailand", location: "Thailand",
    duration: "8 nights · 9 days", days: 9, price: 139000, fee: 0, samplePrice: "$1,390", rating: "4.8 (115)", pace: "Moderate", category: "Adventure",
    image: images.destination_thailand_card, overview: "Combine a coastal stay on the Andaman Sea with markets and temples in northern Thailand.",
    itinerary: ["Arrive in Krabi", "Explore the coast", "Visit limestone islands by boat", "Spend a free day on the coast", "Travel to Chiang Mai", "Explore the old town", "Visit a hillside temple", "Browse a night market", "Depart from Chiang Mai"],
  },
  {
    id: "iceland-south-coast", title: "Iceland South Coast", destination: "iceland", location: "Iceland",
    duration: "6 nights · 7 days", days: 7, price: 242000, fee: 0, samplePrice: "$2,420", rating: "4.9 (91)", pace: "Active", category: "Adventure",
    image: images.destination_iceland_card, overview: "Travel east from Reykjavík past waterfalls and black-sand beaches to Iceland's glacier lagoons.",
    itinerary: ["Arrive in Reykjavík", "Visit south-coast waterfalls", "Explore Vík with a local guide", "Walk in a national park", "Visit a glacier lagoon", "Return to Reykjavík", "Depart from Iceland"],
  },
];

export const packages = [...homePackages.map((trip) => ({ ...trip, ...tripDetails[trip.id] })), ...otherTrips]
  .map((trip) => ({ ...trip, ...shared }));
export type TravelPackage = (typeof packages)[number];

export const articles = homeStories;
export const reviews = homeTestimonials;
export const getDestination = (slug: string) => destinations.find((item) => item.id === slug);
export const getPackage = (slug: string) => packages.find((item) => item.id === slug);
export const getArticle = (slug: string) => articles.find((item) => item.id === slug);

export const faq = [
  { id: "departures", title: "Can I adjust departure dates after reserving?", body: "Request a date change through our planning desk. Changes depend on the itinerary, availability, and the written terms included with your reservation." },
  { id: "flights", title: "Are flights included in package prices?", body: "International flights are excluded. Any local transport included in an itinerary is listed on the package page." },
  { id: "solo", title: "Do you support solo travelers?", body: "Yes. Choose one traveler when exploring a journey. Rooming and final pricing are confirmed with the trip arrangements." },
  { id: "requests", title: "Is a booking request a confirmed reservation?", body: "A booking request records your preferred dates and party. Availability must be verified before the reservation is confirmed." },
];
