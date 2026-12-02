import { expect, test } from "@playwright/test";

test("the public shell and missing-page recovery work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Discover the World/ })).toBeVisible();
  await expect(page.locator("main img")).toHaveCount(18);
  await expect(page.getByRole("heading", { name: "Thoughtful planning at every step" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Get Inspired for Your Next Adventure" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");

  const response = await page.goto("/unknown-wanderly-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Back to Wanderly" }).click();
  await expect(page).toHaveURL("/");
});

test("homepage search opens the filtered package catalog and a package detail", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("form", { name: "Search trips" });
  await search.getByRole("textbox", { name: "Destination", exact: true }).fill("Japan");
  await search.getByRole("button", { name: "Search Trips" }).click();
  await expect(page).toHaveURL(/\/packages\?q=Japan/);
  const packages = page.getByRole("region", { name: "Package results" });
  await expect(packages.getByRole("article")).toHaveCount(1);
  await packages.getByRole("link", { name: "View details for Kyoto & Naoshima Trail" }).click();
  await expect(page).toHaveURL(/\/packages\/kyoto-naoshima/);
  await expect(page.getByRole("heading", { name: "Day-by-Day Itinerary" })).toBeVisible();
});

test("public routes are reachable and customer routes preserve their sign-in destination", async ({ page }) => {
  for (const [path, heading] of [
    ["/destinations", /Destinations shaped/], ["/destinations/bali", "Bali"],
    ["/about", /leave room to breathe/], ["/contact", /route specialist/],
    ["/blog", /travel inspiration/], ["/blog/packing-light", /one carry-on/], ["/faq", /Frequently Asked/],
    ["/privacy-policy", "Privacy Policy"], ["/terms", "Terms and Conditions"],
    ["/login", "Sign In"], ["/register", "Create an Account"],
    ["/forgot-password", "Forgot Password"], ["/reset-password", "Reset Password"],
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  }

  const id = "28c5306f-c4f1-42a4-875c-625e3cf84c95";
  const protectedPaths = ["/profile", "/profile/edit", "/wishlist", "/my-bookings", `/my-bookings/${id}`,
    "/booking/kyoto-naoshima?travelers=3", `/booking/confirmation/${id}`];
  for (const path of protectedPaths) {
    await page.goto(path);
    const redirected = new URL(page.url());
    expect(redirected.pathname).toBe("/login");
    expect(redirected.searchParams.get("next")).toBe(path);
  }
});
