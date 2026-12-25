import { expect, test, type Page } from "@playwright/test";

const merged = [
  {
    project: "AIRI",
    link: "Open the merged AIRI pull request",
    href: "https://github.com/moeru-ai/airi/pull/3641",
  },
  {
    project: "ml4w-lightcrimson-dotfiles",
    link: "Open the merged ml4w-lightcrimson-dotfiles pull request",
    href: "https://github.com/yurihikari/ml4w-lightcrimson-dotfiles/pull/3",
  },
] as const;
const inReview = [
  {
    project: "Caelestia shell",
    link: "Open my pull requests to the Caelestia shell",
    href: "https://github.com/caelestia-dots/shell/pulls?q=is%3Apr+author%3Asystemeror12",
  },
  {
    project: "AIRI",
    link: "Open my pull requests to AIRI",
    href: "https://github.com/moeru-ai/airi/pulls?q=is%3Apr+author%3Asystemeror12",
  },
] as const;

function openSource(page: Page) {
  return page.getByRole("region", { name: "In the open." });
}

test("merged work and work in review stay apart, each linking to its pull requests", async ({
  page,
}) => {
  await page.goto("/");
  const section = openSource(page);
  await expect(section).toHaveAttribute("id", "open-source");
  await expect(section.locator("article h3")).toHaveText(["Merged", "In review"]);

  for (const [name, contributions] of [
    ["Merged", merged],
    ["In review", inReview],
  ] as const) {
    const group = section.getByRole("article", { name, exact: true });
    await expect(group.locator("h4")).toHaveText(contributions.map(({ project }) => project));
    await expect(group.getByRole("link")).toHaveCount(contributions.length);
    for (const { link, href } of contributions) {
      const anchor = group.getByRole("link", { name: link, exact: true });
      await expect(anchor).toHaveAttribute("href", href);
      await expect(anchor).toHaveAttribute("target", "_blank");
      await expect(anchor).toHaveAttribute("rel", "noreferrer");
    }
  }

  // An open pull request is never called merged, and its status is dated.
  const review = section.getByRole("article", { name: "In review", exact: true });
  await expect(review.locator(".progress-status")).toHaveText(/^Open as of \w+ \d{4}$/);
  await expect(review).not.toContainText(/merged|accepted/i);
});

test("the maintainer's rework credits the original author", async ({ page }) => {
  await page.goto("/");
  await expect(openSource(page).getByRole("article", { name: "Merged" })).toContainText(
    "reworked and merged by the maintainer, crediting @systemeror12 as its original author",
  );
});

for (const width of [390, 820, 1440]) {
  test(`at ${width}px the two groups fit the screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const section = openSource(page);
    await section.locator(".progress-pieces").scrollIntoViewIfNeeded();
    await expect(section.locator(".progress-pieces")).toHaveCSS("transform", "none");
    const [first, second] = await section
      .getByRole("article")
      .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().toJSON()));

    if (width > 900) expect(second.left).toBeGreaterThan(first.right);
    else expect(second.top).toBeGreaterThan(first.bottom);
    for (const box of [first, second]) {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
