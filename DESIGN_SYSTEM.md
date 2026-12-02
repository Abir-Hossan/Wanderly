# Wanderly design system

Phase 02 | [Figma homepage](https://www.figma.com/design/zakapjQWGfp3KmMtmGKOhF/Wanderly?node-id=1-2) · [Interaction states](https://www.figma.com/design/zakapjQWGfp3KmMtmGKOhF/Wanderly?node-id=1-2133)

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| Primary | `#123B50` | Primary actions, footer, focus, dark image scrims |
| Secondary | `#20B8A6` | Navigation underline, selected accents and tint base |
| Accent | `#FF8066` | Seasonal or editorial CTA treatment |
| Background | `#F8FAF8` | Page backgrounds and field fills |
| Surface | `#FFFFFF` | Cards, calendar, menu, header and dialog surfaces |
| Primary text | `#172B36` | Body and heading foreground, text on the coral accent |
| Secondary text | `#4D616D` | Descriptions, labels and supporting text |
| Border | `#E5EAE8` | Field and card borders and dividers |

Edit `src/app/globals.css` to change semantic tokens. CSS variables feed Tailwind 4 and the shadcn-style primitives. The success/selection tint derives from secondary and surface. The red error state is a semantic implementation choice. Exact additional token values, font ranks, shadows and spacing need layer inspection. Playfair Display headings and Plus Jakarta Sans interface/body text load from variable Fontsource packages during the build, with neither a remote font runtime dependency nor a system-font requirement. [Fontsource Playfair Display](https://fontsource.org/fonts/playfair-display/use) · [Fontsource Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans/use)

| Scale | Implementation |
| --- | --- |
| Desktop composition | 1280 px outer cap with a roughly 48 px desktop gutter, consistent with the measured Figma frame |
| Responsive composition | 24–48 px fluid gutters; one, two and three columns at the base, small and large layout sizes; mobile menu below the large breakpoint |
| Corners and controls | 8 px fields, 12 px card surfaces and pill actions; form and primary action hit areas start at 44 px |
| Motion | 120 ms state feedback, 220 ms hover lift and 280 ms surface entrance; respect reduced-motion preferences |
| Card media | 4:3 cover for catalog and editorial cards, 3:4 portrait for philosophy, 1:1 circular testimonial images |

## Reusable components

| Component | Location and API |
| --- | --- |
| Button | `src/components/ui/button.tsx`. Native button or Radix Slot composition. Primary, coral, outline, inverse and ghost styles. Use a native disabled button for pending/sold-out states. |
| Input and Select | `src/components/ui/input.tsx`, `select.tsx`. Native form semantics, visible label and status styling. Select keeps operating system keyboard behavior. |
| Date Picker | `src/components/ui/date-picker.tsx`. Radix Popover with DayPicker calendar. Controlled local ISO date value, earliest allowed date and native form submission via hidden input. |
| Dropdown | `src/components/ui/dropdown.tsx`. Radix menu root, trigger, content and items for actions. |
| Badge and Card | `src/components/ui/badge.tsx`, `card.tsx`. Tokenized metadata pill and semantic article/content shell. |
| Dialog | `src/components/ui/dialog.tsx`. Radix modal and side drawer with a scrim, Escape, focus management and a named close control. Include a title and description. |
| Accordion | `src/components/ui/accordion.tsx`. Radix disclosure for FAQ and itinerary content. Provide unique item IDs and an optional initial open item. |
| Breadcrumb | `src/components/ui/breadcrumb.tsx`. Linked ancestors and an accessible current item. |
| Navigation and Footer | `src/components/layout/site-navigation.tsx`, `site-footer.tsx`. Pass approved link targets and active route; only supply account, legal and support URLs when available. |
| Search Panel | `src/components/home/search-panel.tsx`. Native GET form with destination, two constrained calendar controls and travelers. Pass a real action URL when connecting the catalog. |
| Destination, Package, Testimonial and Blog Cards | `src/components/destinations`, `packages` and `home`. Supply structured content and an approved media reference. Add a link only if the destination exists. Package cards can accept the controlled `PackageSaveButton` as the save control. |

[Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) · [Radix Dropdown Menu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) · [DayPicker selection](https://daypicker.dev/docs/selection-modes)

## Integration and verification

The public root exercises the visual sections with all 18 photos in their designated homepage roles. Sample catalog prices, ratings and testimonials are labeled. Full catalog search, authenticated saves and editorial detail routes require later implementation. The Search Panel, date picker and other primitives are available for those routes. The design integration reached its call limit; the inspected Figma canvas and supplied values were used for this phase. Component spacing and breakpoints are implementation defaults pending rendered review. See [ASSET_MAPPING.md](ASSET_MAPPING.md) for byte integrity, cropping and media placement.
