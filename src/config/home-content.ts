import { images } from "./images";

export const homeDestinations = [
  { id: "bali", title: "Bali", region: "Indonesia", description: "Terraced highlands, quiet temple courtyards, and coastal cliffside sanctuaries.", samplePrice: "$1,280", image: images.destination_bali_card },
  { id: "switzerland", title: "Switzerland", region: "Europe", description: "Panoramic alpine rail passes, glacial lakes, and timber-chalet villages.", samplePrice: "$2,640", image: images.destination_switzerland_card },
  { id: "maldives", title: "Maldives", region: "Indian Ocean", description: "Secluded atoll lagoons, coral-reef snorkeling, and unhurried island stays.", samplePrice: "$3,150", image: images.destination_maldives_card },
  { id: "japan", title: "Japan", region: "East Asia", description: "Cedar forest trails, artisan ryokans, and high-speed coastal rail journeys.", samplePrice: "$2,490", image: images.destination_japan_card },
  { id: "thailand", title: "Thailand", region: "Southeast Asia", description: "Andaman limestone coves, northern mountain kitchens, and night markets.", samplePrice: "$1,190", image: images.destination_thailand_card },
  { id: "iceland", title: "Iceland", region: "Nordic Region", description: "Geothermal lagoons, volcanic black beaches, and ring-road waterfalls.", samplePrice: "$2,320", image: images.destination_iceland_card },
] as const;

export const homePackages = [
  { id: "kyoto-naoshima", title: "Kyoto & Naoshima Trail", location: "Japan", duration: "9 nights · 10 days", days: 10, samplePrice: "$2,890", rating: "4.9 (142)", image: images.package_kyoto_naoshima_card,
    overview: "Explore Kyoto’s temple neighborhoods and Kurama’s cedar trails before crossing the Seto Inland Sea to Naoshima and Teshima." },
  { id: "alpine-lakes-rail", title: "Alpine Lakes & Rail", location: "Switzerland", duration: "7 nights · 8 days", days: 8, samplePrice: "$3,120", rating: "4.8 (98)", image: images.package_swiss_alpine_card,
    overview: "Travel by scenic rail through alpine valleys and spend time in lakeside towns and mountain villages." },
  { id: "ubud-coastal-reefs", title: "Ubud & Coastal Reefs", location: "Bali, Indonesia", duration: "8 nights · 9 days", days: 9, samplePrice: "$1,740", rating: "4.9 (186)", image: images.package_bali_ubud_card,
    overview: "Pair time among Ubud’s rice terraces and temple courtyards with a slower stretch on the coast." },
] as const;

export const homeTestimonials = [
  {
    name: "Maya Lin", traveler: "Solo traveler", destination: "Japan",
    quote: "Every train connection and ryokan check-in was seamless. Having quiet mornings in Kyoto without feeling rushed made the whole trip unforgettable.",
    image: images.testimonial_avatar_maya_lin,
  },
  {
    name: "Daniel Carter", traveler: "Family trip", destination: "Switzerland",
    quote: "Comparing two alpine itineraries side by side helped us pick the right pace. The lakefront hotels were spot-on.",
    image: images.testimonial_avatar_daniel_carter,
  },
  {
    name: "Sofia Alvarez", traveler: "Couples retreat", destination: "Bali",
    quote: "When our flight shifted by a day, Wanderly support rearranged our Ubud driver and villa check-in within an hour. Truly effortless.",
    image: images.testimonial_avatar_sofia_alvarez,
  },
] as const;

export const homeStories = [
  {
    id: "slow-rail-europe", category: "Slow Rail", readingTime: "5 min read", title: "Why coastal trains beat short-haul flights in Europe",
    synopsis: "Trading airport queues for scenic dining cars between Genoa, Nice, and Barcelona.",
    preview: "Plan one coastal rail leg at a time and allow enough time for connections. A daytime departure and a window seat are worth a look if the scenery is part of the trip.",
    image: images.blog_slow_rail_europe_thumbnail,
  },
  {
    id: "solo-japan-ryokan", category: "Solo Travel", readingTime: "6 min read", title: "A first-timer's guide to solo ryokan stays in Japan",
    synopsis: "How to choose welcoming family-run inns, learn onsen etiquette, and dine solo.",
    preview: "Check whether the inn accepts single guests and how dinner is served. Ask in advance about dietary needs and the bathing arrangements so you know what to expect on arrival.",
    image: images.blog_solo_japan_ryokan_thumbnail,
  },
  {
    id: "packing-light", category: "Packing Notes", readingTime: "4 min read", title: "Packing one carry-on for ten days of island hopping",
    synopsis: "A practical capsule checklist built for ferries, cobblestone streets, and warm evenings.",
    preview: "Pick layers that work together, shoes you can walk in all day, and a small pouch for essentials you need on the ferry. Check luggage limits for every leg before leaving.",
    image: images.blog_packing_light_thumbnail,
  },
] as const;
