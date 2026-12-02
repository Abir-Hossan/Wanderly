import { expect, test } from "@playwright/test";

const widths = [1440, 1280, 1024, 768, 430, 390, 375, 360];
const publicPaths = [
  "/", "/destinations", "/destinations/bali", "/packages", "/packages/kyoto-naoshima",
  "/about", "/contact", "/blog", "/blog/packing-light", "/faq", "/privacy-policy",
  "/terms", "/login", "/register", "/forgot-password", "/reset-password",
];

for (const width of widths) {
  test(`Wanderly fits ${width}px and exposes reachable navigation`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 860 });
    for (const path of publicPaths) {
      await page.goto(path);
      await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
        { message: `${path} at ${width}px should fit the viewport` }).toBeLessThanOrEqual(1);
    }

    await page.goto("/");
    if (width >= 768) {
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Open navigation" })).toBeHidden();
      await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Packages" }).click();
    } else {
      const trigger = page.getByRole("button", { name: "Open navigation" });
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog", { name: "Wanderly" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await trigger.click();
      await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Packages" }).click();
      await expect(page.getByRole("dialog", { name: "Wanderly" })).toBeHidden();
    }
    await expect(page).toHaveURL(/\/packages$/);
    const filter = width < 1024 ? page.getByRole("button", { name: "Filters", exact: true }) :
      page.getByRole("form", { name: "Catalog filters" });
    await expect(filter).toBeVisible();
  });
}

test("mobile filters combine, sorting updates the order, and pagination retains the query", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/packages");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  const drawer = page.getByRole("dialog", { name: "Filter results" });
  await drawer.getByLabel("Region").selectOption("Asia");
  await drawer.getByLabel("Maximum sample price (USD)").fill("3000");
  await drawer.getByLabel("Duration").selectOption("9");
  await drawer.getByLabel("Sort by").selectOption("price");
  await drawer.getByRole("button", { name: "Apply filters" }).click();
  await expect(drawer).toBeHidden();
  const results = page.getByRole("region", { name: "Package results" });
  await expect(results.getByRole("article")).toHaveCount(2);
  await expect(results.getByRole("article").first()).toContainText("Andaman & Chiang Mai");
  await expect(results.getByRole("article").last()).toContainText("Ubud & Coastal Reefs");

  await page.goto("/packages?sort=price");
  await page.getByRole("navigation", { name: "Pagination" }).getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(/sort=price&page=2$/);
  await expect(results.getByRole("article")).toHaveCount(2);
  await expect(page.getByRole("link", { name: "Page 2" })).toHaveAttribute("aria-current", "page");

  await page.goto("/packages?q=zznoresults");
  await expect(page.getByRole("heading", { name: "No packages match" })).toBeVisible();
  await page.getByRole("link", { name: "Reset filters" }).click();
  await expect(results.getByRole("article")).toHaveCount(4);
});

test("mobile date selection respects departure and passes travelers to search", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/?departureFrom=2028-01-10&returnBy=2028-01-21");
  const search = page.getByRole("form", { name: "Search trips" });
  await search.getByRole("textbox", { name: "Destination", exact: true }).fill("Japan");
  await search.getByRole("button", { name: /^Departure date/ }).click();
  await page.getByRole("button", { name: /January 18/ }).click();
  await search.getByRole("button", { name: /^Return date/ }).click();
  await expect(page.getByRole("button", { name: /January 12/ })).toBeDisabled();
  await page.getByRole("button", { name: /January 28/ }).click();
  await search.getByLabel("Travelers").selectOption("3");
  await search.getByRole("button", { name: "Search Trips" }).click();
  await expect(page).toHaveURL(/q=Japan&departureFrom=2028-01-18&returnBy=2028-01-28&travelers=3/);
  await expect(page.getByRole("region", { name: "Package results" }).getByRole("article")).toHaveCount(1);
});

test("newsletter and contact reject malformed email before submission", async ({ page }) => {
  for (const path of ["/#newsletter", "/contact"]) {
    await page.goto(path);
    const email = page.getByLabel("Email address", { exact: true });
    await email.fill("bad-email");
    expect(await email.evaluate((field) => field instanceof HTMLInputElement && field.validity.typeMismatch)).toBe(true);
  }
});

test("a contact validation error keeps the entered fields", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 780 });
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("QA Traveler");
  const email = page.getByLabel("Email address", { exact: true });
  await email.fill("qa@example.test");
  await page.getByLabel("Subject").fill("QA check");
  await page.getByLabel("Message", { exact: true }).fill("            ");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("alert")).toContainText("Check your name, email, subject and message");
  await expect(email).toHaveValue("qa@example.test");
});

test("homepage media loads at a narrow viewport", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  const photos = page.locator("main img");
  await expect(photos).toHaveCount(18);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((element) => element instanceof HTMLImageElement ? element.naturalWidth : 0)).toBeGreaterThan(0);
  }
});
