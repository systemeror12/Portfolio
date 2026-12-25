import { expect, test } from "@playwright/test";

const titles = ["Memorial Park Receivables", "E-Learning Platform", "School Canteen Till"];

test("each system says which part was mine, and none claims to be live", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Also built." });
  await expect(section.locator("article h3")).toHaveText(titles);
  for (const title of titles) {
    const card = section.getByRole("article", { name: title, exact: true });
    await expect(card.getByRole("heading", { name: "My part" })).toBeVisible();
    await expect(card.locator(".also-built-status")).toHaveText(/^Odoo \d+ · \d{4} to \d{4}$/);
  }
  const text = await section.innerText();
  expect(text).not.toMatch(/\blive\b(?! balance)|in production|delivered|deployed/i);
  await expect(section.getByRole("link")).toHaveCount(0);
});

for (const width of [390, 820, 1024, 1440]) {
  test(`at ${width}px the three panels fit the screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const pieces = page.locator("#also-built .progress-pieces");
    await pieces.scrollIntoViewIfNeeded();
    await expect(pieces).toHaveCSS("transform", "none");
    const boxes = await pieces
      .locator("article")
      .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().toJSON()));
    expect(boxes).toHaveLength(3);
    for (const [k, box] of boxes.entries()) {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
      if (k === 0) continue;
      if (width > 900) expect(box.left).toBeGreaterThan(boxes[k - 1].right);
      else expect(box.top).toBeGreaterThan(boxes[k - 1].bottom);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
