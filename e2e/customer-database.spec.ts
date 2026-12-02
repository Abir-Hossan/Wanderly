import { expect, test, type Page } from "@playwright/test";

test.skip(process.env.WANDERLY_E2E_DB !== "1", "Requires an explicitly selected disposable, migrated and seeded database.");

const password = "Test-only-wanderly-394!";

async function register(page: Page, email: string) {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("QA Traveler");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await page.getByRole("button", { name: "Create Account" }).click();
  await expect(page).toHaveURL(/\/profile$/);
}

test("auth, wishlist, mobile checkout and booking ownership", async ({ page, browser }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 820 });
  const email = `qa-primary-${crypto.randomUUID()}@example.test`;
  await register(page, email);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL("/");
  await page.goto("/login");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page).toHaveURL(/\/profile$/);

  await page.goto("/packages/kyoto-naoshima");
  await page.getByRole("button", { name: "Save to wishlist" }).click();
  await expect(page.getByRole("button", { name: "Remove from wishlist" })).toBeVisible();
  await page.goto("/wishlist");
  await expect(page.getByRole("heading", { name: "Kyoto & Naoshima Trail" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Kyoto & Naoshima Trail" })).toBeVisible();
  await page.getByRole("button", { name: "Remove from wishlist" }).click();
  await expect(page.getByRole("heading", { name: "No saved packages yet" })).toBeVisible();

  const availability = await page.request.get("/api/packages/kyoto-naoshima/availability");
  expect(availability.ok()).toBe(true);
  const { departures } = await availability.json() as { departures: { startsOn: string; available: number }[] };
  const departure = departures.find((slot) => slot.available >= 2);
  expect(departure).toBeTruthy();
  if (!departure) throw new Error("Seed an open Kyoto departure with at least two seats.");

  await page.goto("/booking/kyoto-naoshima");
  await page.getByLabel("Number of travelers").selectOption("2");
  await page.getByLabel("Departure", { exact: true }).selectOption(departure.startsOn);
  await page.getByLabel("Phone number").fill("+1 123 456 7890");
  await page.getByLabel("Traveler 2 full name").fill("QA Second Traveler");
  const submit = page.getByRole("button", { name: "Confirm Booking Request" });
  await submit.click();
  await expect(page).toHaveURL(/\/booking\/kyoto-naoshima$/);
  await page.getByRole("checkbox", { name: /I agree to Wanderly/ }).check();
  await submit.click();
  await expect(page).toHaveURL(/\/booking\/confirmation\//);
  await expect(page.getByRole("heading", { name: "Booking Request Received" })).toBeVisible();
  const reference = page.getByText("Booking reference", { exact: true }).locator("..").locator("dd");
  const persisted = await reference.innerText();
  expect(persisted).toMatch(/^[0-9a-f-]{36}$/);
  await page.reload();
  await expect(reference).toHaveText(persisted);
  await expect(page.getByText("QA Second Traveler", { exact: true })).toBeVisible();
  const protectedUrl = page.url();

  await page.goto("/my-bookings");
  await expect(page.getByRole("heading", { level: 1, name: "My Bookings" })).toBeVisible();
  const trip = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Kyoto & Naoshima Trail" }) });
  await trip.getByRole("link", { name: "View booking" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Booking Details" })).toBeVisible();
  await expect(reference).toHaveText(persisted);
  const detailsUrl = page.url();

  const other = await browser.newPage({ viewport: { width: 390, height: 820 } });
  try {
    await register(other, `qa-other-${crypto.randomUUID()}@example.test`);
    await other.goto("/my-bookings");
    await expect(other.getByRole("heading", { name: "No bookings yet" })).toBeVisible();
    for (const path of [protectedUrl, detailsUrl]) {
      await other.goto(path);
      await expect(other.getByRole("heading", { name: "Page not found" })).toBeVisible();
      await expect(other.getByText(persisted)).toHaveCount(0);
    }
  } finally {
    await other.close();
  }
});

test("newsletter and contact show database-backed success feedback", async ({ page }) => {
  const email = `qa-forms-${crypto.randomUUID()}@example.test`;
  await page.goto("/#newsletter");
  const newsletter = page.getByRole("form", { name: "Newsletter subscription" });
  await newsletter.getByLabel("Email address").fill(email);
  await newsletter.getByRole("button", { name: "Subscribe" }).click();
  await expect(newsletter.getByRole("status")).toContainText("Subscribed");

  await page.goto("/contact");
  await page.getByLabel("Full name").fill("QA Traveler");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Subject").fill("QA submission");
  await page.getByLabel("Message", { exact: true }).fill("Test submission for a disposable development environment.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("status")).toContainText("Your message was received");
});
