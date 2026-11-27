import { test, expect } from "@playwright/test";

test.describe("VektorGrid Core E2E Flows", () => {
  test("Homepage renders hero and navigation links", async ({ page }) => {
    await page.goto("http://localhost:3000/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Precision Engineering");
    await expect(page.getByRole("link", { name: "Request a Project" })).toBeVisible();
  });
});
