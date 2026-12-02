# Wanderly asset mapping

Phase 02 | [Figma homepage](https://www.figma.com/design/zakapjQWGfp3KmMtmGKOhF/Wanderly?node-id=1-2) · [Design system](DESIGN_SYSTEM.md)

The supplied archive was verified at SHA-256 `0d8c17a6e2d57b062cbb5e147b563f0ef10f4b1014f85e5b74fe9ca72c02a8e3`. Each original member is `stitch_wanderly_travel_platform_design/<asset-name>.png/screen.png`. Extracted PNGs retain the original bytes under the requested descriptive names.

| Local file | Native pixels | Mounted placement | Treatment |
| --- | --- | --- | --- |
| `public/images/homepage/homepage_hero_background.png` | 1376 × 768 | Hero full-bleed background | Full bleed, cover, dark scrim, decorative, preloaded |
| `public/images/homepage/experience_travel_story.png` | 896 × 1200 | Our Philosophy left portrait | 3:4 portrait cover, descriptive alt |
| `public/images/homepage/promotion_autumn_mediterranean.png` | 1376 × 768 | Autumn on the Mediterranean Coast banner background | Rounded cover, dark scrim, decorative |
| `public/images/destinations/destination_bali_card.png` | 1200 × 896 | Popular Destinations, row 1 left | 4:3 cover, descriptive alt |
| `public/images/destinations/destination_japan_card.png` | 1200 × 896 | Popular Destinations, row 2 left | 4:3 cover, descriptive alt |
| `public/images/destinations/destination_thailand_card.png` | 1200 × 896 | Popular Destinations, row 2 center | 4:3 cover, descriptive alt |
| `public/images/destinations/destination_iceland_card.png` | 1200 × 896 | Popular Destinations, row 2 right | 4:3 cover, descriptive alt |
| `public/images/destinations/destination_switzerland_card.png` | 1200 × 896 | Popular Destinations, row 1 center | 4:3 cover, descriptive alt |
| `public/images/destinations/destination_maldives_card.png` | 1200 × 896 | Popular Destinations, row 1 right | 4:3 cover, descriptive alt |
| `public/images/packages/package_kyoto_naoshima_card.png` | 1200 × 896 | Handpicked Experiences, Kyoto & Naoshima Trail | 4:3 cover, descriptive alt |
| `public/images/packages/package_swiss_alpine_card.png` | 1200 × 896 | Handpicked Experiences, Alpine Lakes & Rail | 4:3 cover, descriptive alt |
| `public/images/packages/package_bali_ubud_card.png` | 1200 × 896 | Handpicked Experiences, Ubud & Coastal Reefs | 4:3 cover, descriptive alt |
| `public/images/testimonials/testimonial_avatar_maya_lin.png` | 1024 × 1024 | Words from recent journeys, Maya Lin avatar | 1:1 circular cover, empty alt beside visible attribution |
| `public/images/testimonials/testimonial_avatar_daniel_carter.png` | 1024 × 1024 | Words from recent journeys, Daniel Carter avatar | 1:1 circular cover, empty alt beside visible attribution |
| `public/images/testimonials/testimonial_avatar_sofia_alvarez.png` | 1024 × 1024 | Words from recent journeys, Sofia Alvarez avatar | 1:1 circular cover, empty alt beside visible attribution |
| `public/images/blog/blog_slow_rail_europe_thumbnail.png` | 1200 × 896 | Field notes, European coastal rail card | 4:3 cover, descriptive alt |
| `public/images/blog/blog_solo_japan_ryokan_thumbnail.png` | 1200 × 896 | Field notes, solo ryokan card | 4:3 cover, descriptive alt |
| `public/images/blog/blog_packing_light_thumbnail.png` | 1200 × 896 | Field notes, island-hopping packing card | 4:3 cover, descriptive alt |

All references originate in `src/config/images.ts`. `src/config/home-content.ts` supplies card records, and `src/components/home/home-hero.tsx` and `home-asset-sections.tsx` pass their section media to `AssetImage`. Rendered requests use Next.js Image with native dimensions and per-slot `sizes`. The hero is the only preloaded image. Backgrounds are decorative. The adjacent testimonial names provide the accessible credit.

The hero PNG contains baked-in lettering. The original is preserved and placed behind the dark overlay. Several media slots in the observed Figma canvas appeared blank. This phase uses the explicitly named supplied photographs in those sections. Additional gallery, map, team or catalog media require an approved source. Homepage package titles follow the homepage frame. A matching catalog entry must be confirmed before reusing a cover under a different title.

## Verification

All 18 archive member CRCs, original dimensions, local files and byte-for-byte matches were checked. Local PNG path references and usage of each manifest entry were checked from source. The existing Playwright smoke test now expects all 18 mounted images. Rendered verification requires an installed Next.js build.

[Next.js Image component](https://nextjs.org/docs/app/api-reference/components/image)
