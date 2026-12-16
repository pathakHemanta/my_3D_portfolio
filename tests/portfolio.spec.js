import { readFile } from "node:fs/promises";
import { expect, test as base } from "@playwright/test";
import { preview } from "vite";

const test = base.extend({
  mode: ["offline", { option: true }],
  site: async ({ mode }, use) => {
    // Real HTTP responses let Chromium handle file downloads as it does in production.
    const server = await preview({
      build: { outDir: `node_modules/.cache/portfolio-tests/${mode}` },
      preview: { port: 0, host: "127.0.0.1" },
    });
    try {
      await use(`http://127.0.0.1:${server.httpServer.address().port}`);
    } finally {
      await server.close();
    }
  },
});

test.beforeEach(async ({ page, site }) => {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.origin === site ? route.continue() : route.abort();
  });
});

async function openPortfolio(page, site) {
  await page.goto(site);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
}

test("mobile navigation, local previews and fallback contact links work without 3D", async ({
  page,
  site,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  await openPortfolio(page, site);
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.press("Enter");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("#projects")).toBeInViewport();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  const previews = page.locator("article img");
  await expect(previews).toHaveCount(6);
  for (const preview of await previews.all()) {
    await preview.scrollIntoViewIfNeeded();
    await expect.poll(() => preview.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByRole("link", { name: /View screenshot/ })).toHaveCount(2);
  await expect(page.getByRole("link", { name: /Visit website/ })).toHaveCount(4);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
  await expect(page.locator("form, canvas")).toHaveCount(0);
  expect(requests.some((url) => /\.glb|react-three-fiber/.test(url))).toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test("reduced motion keeps the static preview and résumé available", async ({ page, site }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPortfolio(page, site);
  await expect(page.locator('img[src="/desktop_pc/poster.webp"]')).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download résumé/ }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Hemanta-Pathak-Resume.pdf");
  expect((await readFile(await file.path())).subarray(0, 5).toString()).toBe("%PDF-");
});

test("desktop models render only in view and do not produce invalid geometry", async ({
  page,
  site,
}) => {
  const errors = [];
  const models = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (/NaN|WebGL error/i.test(m.text())) errors.push(m.text());
  });
  page.on("request", (r) => {
    if (r.url().endsWith(".glb")) models.push(new URL(r.url()).pathname);
  });
  await openPortfolio(page, site);
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(page.locator('img[src="/desktop_pc/poster.webp"]')).toHaveCount(0, {
    timeout: 15000,
  });
  expect(models).toEqual(["/desktop_pc/scene.glb"]);
  await page
    .locator("#contact")
    .evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator("canvas")).toHaveCount(2);
  await expect(page.locator('img[src="/planet/poster.webp"]')).toHaveCount(0, { timeout: 15000 });
  expect(models).toContain("/planet/scene.glb");
  await page
    .locator("#work")
    .evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.locator("#top").evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(page.locator('img[src="/desktop_pc/poster.webp"]')).toHaveCount(0);
  expect(models.filter((url) => url.includes("desktop_pc"))).toHaveLength(1);
  expect(errors).toEqual([]);
});

test("a WebGL failure leaves the poster and navigation available", async ({ page, site }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.includes("webgl") ? null : getContext.call(this, type, ...args);
    };
  });
  const error = page.waitForEvent("console", (msg) => /WebGL context/i.test(msg.text()));
  await openPortfolio(page, site);
  await error;
  await expect(page.locator('img[src="/desktop_pc/poster.webp"]')).toBeVisible();
  await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
});

test.describe("Configured EmailJS", () => {
  test.use({ mode: "configured" });

  test("contact validates input, blocks duplicate sends and preserves a failed draft for retry", async ({
    page,
    site,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPortfolio(page, site);
    const messages = [];
    let rejectSend;
    const pending = new Promise((resolve) => {
      rejectSend = resolve;
    });
    await page.route("https://api.emailjs.com/**", async (route) => {
      const headers = {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "content-type",
      };
      if (route.request().method() === "OPTIONS") return route.fulfill({ headers });
      messages.push(route.request().postDataJSON().template_params);
      if (messages.length === 1) {
        await pending;
        return route.fulfill({ status: 500, headers, body: "Failed" });
      }
      return route.fulfill({ headers, body: "OK" });
    });

    const submit = page.getByRole("button", { name: "Send message" });
    const message = page.getByLabel("Message", { exact: true });
    await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
    await page.getByLabel("Email", { exact: true }).fill("visitor@example.org");
    await message.fill("   ");
    await submit.click();
    await expect(page.getByRole("status")).toContainText("Please enter");
    expect(messages).toHaveLength(0);
    await message.fill("Test message");
    await submit.click();
    await expect(submit).toBeDisabled();
    await page.locator("form").evaluate((form) => form.requestSubmit());
    await expect.poll(() => messages.length).toBe(1);
    expect(messages[0]).not.toHaveProperty("to_email");
    expect(messages[0].reply_to).toBe("visitor@example.org");
    rejectSend();
    await expect(page.getByRole("status")).toContainText("try again");
    await expect(message).toHaveValue("Test message");
    await submit.click();
    await expect(page.getByRole("status")).toContainText("Thanks");
    await expect(message).toHaveValue("");
    expect(messages).toHaveLength(2);
  });
});
