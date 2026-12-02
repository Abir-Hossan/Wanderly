# Wanderly Phase 07 responsive and visual QA

## Figma and source comparison

The desktop Figma canvas was inspected in the browser, including the Homepage header, hero, search row, destinations, and featured packages. The integration reported a plan rate limit for detailed design metadata and image export. The local site could not run because npm dependency installation failed. The observations below compare the design canvas with implementation source.

| Item | Figma evidence | Implementation evidence |
| --- | --- | --- |
| Header and container | The 1280 px homepage has a header about 82 px high and 48 px content insets. | The desktop header uses `5.125rem`. The shared 1280 px outer container uses a maximum 48 px gutter per side. |
| Typography | Serif display headings and a sans-serif body. | Playfair Display and Plus Jakarta Sans are imported locally. The desktop homepage title is set at the `text-6xl` breakpoint. Visual line heights and wrapping need a render. |
| Hero and search | Dark hero, left-aligned headline, two calls to action, and a full-width search row near the bottom. The anonymous canvas showed a flat hero. | The hero is at least 764 px at the desktop breakpoint. The supplied photo uses centered cover with a dark overlay. The desktop search uses five columns. Actual lettering visibility, image exposure and baselines need a screenshot. |
| Cards | Desktop homepage grids show three cards per row with approximately 24 px gaps and near 4:3 media slots. Some image slots were blank in the shared canvas. | The grid uses the same column count and gap with 4:3 crops. All 18 project images are byte-identical to archive members. Actual crop framing and card dimensions need a render. |
| Catalog controls | The Destinations design shows style chips including Solo, Couples, Family and Adventure. | The implemented catalog uses region, category and sort selectors with a mobile filter drawer. The visible treatment and categories differ. The catalog contains no verified audience taxonomy for Solo, Couples or Family. |
| Footer and section rhythm | A dark footer and alternating light sections are visible in the reference. | The footer, brand surfaces and listed sections are present. Final vertical rhythm and column alignment need browser measurements. |

The source uses the supplied coastal hero and fills the named image slots in line with the asset requirements. The Figma canvas also prefilled example travel dates. The implementation leaves dates open until chosen, so the search starts without applying stale demo dates.

## Viewport matrix

| Viewports | Source inspection | Browser result |
| --- | --- | --- |
| 1440, 1280 | Full navigation, desktop hero search row, three-column catalog grid. | Pending |
| 1024 | Desktop navigation breakpoint active. Compact hero search and responsive grids. | Pending |
| 768 | Compact primary navigation and two-column listing layouts where supported. | Pending |
| 430, 390, 375, 360 | Navigation and filters use drawers. Search fields, booking form, galleries and listings stack or reflow. | Pending |

The Playwright matrix enumerates these eight widths. It checks overflow and navigation and includes separate mobile form, filter, calendar and media cases.

## Accessibility

- Input, select, date controls and textareas use a dedicated outline token. Calculated border contrast increased from **1.22:1** on white to **3.60:1** on white and **3.43:1** on the light background. The brand palette and card borders retain their existing colors. Primary and secondary text on the light background measure **13.95:1** and **6.17:1**.
- The skip link now targets a focusable main element. Missing-resource views inside the site shell reuse its main landmark.
- Source review checked layout landmarks, focus styles, labels, feedback regions, decorative media treatment and descriptive image alternatives. Browser tab order, drawer focus, screen-reader announcements, rendered contrast and WCAG conformance remain unverified.

[Wanderly Figma](https://www.figma.com/design/zakapjQWGfp3KmMtmGKOhF/Wanderly?node-id=1-2) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
