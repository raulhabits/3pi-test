/**
 * EXERCISE 1 — starting point for the `/contact` tests.
 * Reference: `tests/example/products.spec.ts`.
 */
import { test, expect } from "@playwright/test";

test.describe("Contact page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("Every form items are rendered as expected", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Contact us" })).toBeVisible();
    const nameInput = page.getByLabel("Name");
    await expect(nameInput).toBeVisible();
    
    const emailInput = page.getByLabel("Email");
    await expect(emailInput).toBeVisible();

    const messageInput = page.getByLabel("Message");
    await expect(messageInput).toBeVisible();

    await expect(page.getByRole("button", { name: "Send message" })).toBeVisible();
  });

  test("Submit success (happy path)", async ({page}) => {
    await page.locator("#contact-name").fill("Raul");
    await page.locator("#contact-email").fill("raulhabits@gmail.com");
    await page.locator("#contact-message").fill("This is the message sent");

    await page.getByRole("button", { name: "Send message" }).click();
    
    await expect(page.getByTestId("success")).toBeVisible();
  });

  test("No Name provided", async ({page}) => {
    await page.locator("#contact-email").fill("raulhabits@gmail.com");
    await page.locator("#contact-message").fill("This is the message sent");

    await page.getByRole("button", { name: "Send message" }).click();
    
    await expect(page.getByTestId("error")).toBeVisible();
  });

  test("No Message provided", async ({page}) => {
    await page.locator("#contact-name").fill("Raul");
    await page.locator("#contact-email").fill("raulhabits@gmail.com");

    await page.getByRole("button", { name: "Send message" }).click();
    
    await expect(page.getByTestId("error")).toBeVisible();
  });

  test("No Email provided", async ({page}) => {
    await page.locator("#contact-name").fill("Raul");
    await page.locator("#contact-message").fill("This is the message sent");

    await page.getByRole("button", { name: "Send message" }).click();
    
    await expect(page.getByTestId("error")).toBeVisible();
  });

  test("Email provided with wrong format", async ({page}) => {
    await page.locator("#contact-name").fill("Raul");
    await page.locator("#contact-email").fill("something");
    await page.locator("#contact-message").fill("This is the message sent");

    await page.getByRole("button", { name: "Send message" }).click();
    
    await expect(page.getByTestId("error")).toBeVisible();
  });


});
