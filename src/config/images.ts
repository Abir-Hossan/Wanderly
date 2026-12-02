export interface WanderlyImage {
  src: `/images/${string}.png`;
  width: number;
  height: number;
  alt: string;
}

export const images = {
  homepage_hero_background: {
    src: "/images/homepage/homepage_hero_background.png",
    width: 1376,
    height: 768,
    alt: "A rugged Mediterranean coastline at sunset",
  },
  experience_travel_story: {
    src: "/images/homepage/experience_travel_story.png",
    width: 896,
    height: 1200,
    alt: "An open travel notebook and camera on a coastal terrace",
  },
  promotion_autumn_mediterranean: {
    src: "/images/homepage/promotion_autumn_mediterranean.png",
    width: 1376,
    height: 768,
    alt: "A shaded terrace overlooking the Mediterranean",
  },
  destination_bali_card: {
    src: "/images/destinations/destination_bali_card.png",
    width: 1200,
    height: 896,
    alt: "Sunlight falling across Bali rice terraces",
  },
  destination_japan_card: {
    src: "/images/destinations/destination_japan_card.png",
    width: 1200,
    height: 896,
    alt: "Lantern-lit street in Japan at dusk",
  },
  destination_thailand_card: {
    src: "/images/destinations/destination_thailand_card.png",
    width: 1200,
    height: 896,
    alt: "A long-tail boat beside limestone cliffs in Thailand",
  },
  destination_iceland_card: {
    src: "/images/destinations/destination_iceland_card.png",
    width: 1200,
    height: 896,
    alt: "Black-sand shore and offshore rock stacks in Iceland",
  },
  destination_switzerland_card: {
    src: "/images/destinations/destination_switzerland_card.png",
    width: 1200,
    height: 896,
    alt: "Alpine lake below snow-covered Swiss mountains",
  },
  destination_maldives_card: {
    src: "/images/destinations/destination_maldives_card.png",
    width: 1200,
    height: 896,
    alt: "Overwater villas above a turquoise reef in the Maldives",
  },
  package_kyoto_naoshima_card: {
    src: "/images/packages/package_kyoto_naoshima_card.png",
    width: 1200,
    height: 896,
    alt: "A guest looking out from a ryokan veranda into a Japanese garden",
  },
  package_swiss_alpine_card: {
    src: "/images/packages/package_swiss_alpine_card.png",
    width: 1200,
    height: 896,
    alt: "A red Swiss train crossing a stone viaduct",
  },
  package_bali_ubud_card: {
    src: "/images/packages/package_bali_ubud_card.png",
    width: 1200,
    height: 896,
    alt: "A villa pool overlooking the hills near Ubud",
  },
  testimonial_avatar_maya_lin: {
    src: "/images/testimonials/testimonial_avatar_maya_lin.png",
    width: 1024,
    height: 1024,
    alt: "Maya Lin",
  },
  testimonial_avatar_daniel_carter: {
    src: "/images/testimonials/testimonial_avatar_daniel_carter.png",
    width: 1024,
    height: 1024,
    alt: "Daniel Carter",
  },
  testimonial_avatar_sofia_alvarez: {
    src: "/images/testimonials/testimonial_avatar_sofia_alvarez.png",
    width: 1024,
    height: 1024,
    alt: "Sofia Alvarez",
  },
  blog_slow_rail_europe_thumbnail: {
    src: "/images/blog/blog_slow_rail_europe_thumbnail.png",
    width: 1200,
    height: 896,
    alt: "European coastline seen through a train window",
  },
  blog_solo_japan_ryokan_thumbnail: {
    src: "/images/blog/blog_solo_japan_ryokan_thumbnail.png",
    width: 1200,
    height: 896,
    alt: "A solo traveler walking through a wooded path in Japan",
  },
  blog_packing_light_thumbnail: {
    src: "/images/blog/blog_packing_light_thumbnail.png",
    width: 1200,
    height: 896,
    alt: "A small bag and travel essentials arranged on a bed",
  },
} as const satisfies Record<string, WanderlyImage>;
