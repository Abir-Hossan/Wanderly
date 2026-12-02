import { expect, test } from "@playwright/test";

import { getSearchOrigin } from "../src/config/site";

const origin = getSearchOrigin();

test("public routes have distinct titles and filtered URLs share the catalog canonical", async ({ page }) => {
  await page.goto("/packages?q=Japan");
  await expect(page).toHaveTitle("Travel Packages | Wanderly");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Compare travel itineraries/);

  if (origin) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/packages`);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", `${origin}/packages`);
  } else {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }

  await page.goto("/packages/kyoto-naoshima");
  await expect(page).toHaveTitle("Kyoto & Naoshima Trail | Wanderly");
  if (origin) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/packages/kyoto-naoshima`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /package_kyoto_naoshima_card\.png$/);
  }
});

test("The sitemap and robots file follow the deployment's indexing policy", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  const sitemap = await request.get("/sitemap.xml");
  expect(robots.ok()).toBe(true);
  expect(sitemap.ok()).toBe(true);

  const rules = await robots.text();
  const xml = await sitemap.text();
  if (origin) {
    expect(rules).toContain(`Sitemap: ${origin}/sitemap.xml`);
    expect(xml).toContain(`<loc>${origin}/destinations/japan</loc>`);
    expect(xml).toContain(`<loc>${origin}/blog/packing-light</loc>`);
    expect(xml).not.toMatch(/\/login|\/booking\/|\/privacy-policy/);
  } else {
    expect(rules).toMatch(/^Disallow: \/\s*$/m);
    expect(xml).not.toContain("<loc>");
  }
});

test("account entry points and draft policies stay out of search", async ({ page, request }) => {
  const login = await request.get("/login");
  expect(login.headers()["cache-control"]).toContain("no-store");
  expect(login.headers()["x-robots-tag"]).toContain("noindex");

  await page.goto("/privacy-policy");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
