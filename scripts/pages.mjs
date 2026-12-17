import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.BASE_URL || "http://localhost:3100";
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const routes = [
  "/",
  "/treatments",
  "/clinical-studies",
  "/price-list",
  "/dermaloca-facials",
  "/clinical-studies/before-after",
  "/testimonials",
  "/location",
];
const labels = [
  "Home",
  "Treatments",
  "Clinical Studies",
  "Price List",
  "Dermaloca Facials",
  "Before & After",
  "Testimonials",
  "Location",
];
const failures = [];
page.on("pageerror", (e) => failures.push(e.message));
for (let i = 0; i < routes.length; i++) {
  const response = await page.goto(base + routes[i], {
    waitUntil: "networkidle",
  });
  assert.equal(response.status(), 200);
  assert.ok((await page.title()).includes("Brampton Laser Clinic"));
  const heading = page
    .locator(
      {
        "/dermaloca-facials": "main section strong",
        "/location": "main h2",
      }[routes[i]] ?? "main h1",
    )
    .first();
  assert.ok(await heading.isVisible(), routes[i]);
  for (const [region, logo] of [
    ["header", "logo2.png"],
    ["footer", "logo.png"],
  ]) {
    const mark = page.locator(region + " .mast");
    assert.equal(await mark.getAttribute("href"), "/");
    const image = mark.getByRole("img", { name: "Brampton Laser Clinic" });
    assert.equal(await image.getAttribute("src"), "/logo/" + logo);
    assert.ok(await image.isVisible());
  }
  if (["/clinical-studies", "/treatments", "/location"].includes(routes[i])) {
    assert.equal(
      await page.locator("main .atmosphere, main video, main audio").count(),
      0,
    );
  }
  await page.locator(".menu-toggle").click();
  const menu = page.getByRole("dialog", { name: "Clinic menu" });
  assert.ok(await menu.isVisible());
  assert.equal(
    await menu.locator("nav a[aria-current=page]").innerText(),
    labels[i],
  );
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
  assert.equal(
    await page
      .locator(".menu-toggle")
      .evaluate((el) => el === document.activeElement),
    true,
  );
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth),
    1280,
  );
  if (routes[i] === "/") {
    await page.locator("footer .mast").click({ trial: true, timeout: 5000 });
  }
  console.log(routes[i], await heading.innerText());
}
for (let i = 0; i < routes.length; i++) {
  await page.goto(base);
  await page.locator(".menu-toggle").click();
  await page
    .locator(".menu-content")
    .getByRole("link", { name: labels[i], exact: true })
    .click();
  await page.waitForURL(base + routes[i]);
  assert.equal(new URL(page.url()).pathname, routes[i]);
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + "/treatments");
await page.locator(".menu-toggle").click();
await page
  .locator("header nav a", {
    hasText: "Price List",
  })
  .click();
assert.equal(new URL(page.url()).pathname, "/price-list");
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth),
  390,
);
await page.locator(".menu-toggle").click();
await page.locator("header nav a", { hasText: "Location" }).click();
assert.equal(new URL(page.url()).pathname, "/location");
assert.equal(await page.locator("#consultation form").count(), 1);
const sitemap = await (await page.request.get(base + "/sitemap.xml")).text();
for (const route of routes)
  assert.ok(
    sitemap.includes("bramptonlaserclinic.com" + (route === "/" ? "/" : route)),
  );
assert.deepEqual(failures, []);
assert.equal(
  await page.goto(base + "/dermaloca-facials").then((r) => r.status()),
  200,
);
assert.equal(await page.locator("article[id^=facial-]").count(), 5);
for (const photo of await page.locator("article[id^=facial-] img").all()) {
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate((img) => img.decode());
}
await page.goto(base + "/clinical-studies/before-after", {
  waitUntil: "domcontentloaded",
});
const galleryTopics = page.getByRole("navigation", { name: "Gallery topics" });
assert.equal(await galleryTopics.getByRole("link").count(), 17);
assert.equal(
  await page.getByRole("heading", { name: "Acne", exact: true }).count(),
  1,
);
await galleryTopics.getByRole("link", { name: /Hair Removal/ }).click();
await page
  .getByRole("heading", { name: "Hair Removal", exact: true })
  .waitFor();
assert.equal(await page.locator("main section:target figure").count(), 9);
await galleryTopics.waitFor({ state: "hidden" });
await page.locator("summary").filter({ hasText: "Show topics" }).click();
await galleryTopics.waitFor({ state: "visible" });
await galleryTopics.getByRole("link", { name: /Acne/ }).click();
await galleryTopics.waitFor({ state: "hidden" });
assert.equal(await page.locator("main section:target figure").count(), 11);
await page.goto(base + "/clinical-studies", {
  waitUntil: "domcontentloaded",
});

const files = new Set();
for (const slug of [
  "vascular-lesions",
  "hair-removal",
  "skin-typing",
  "photorejuvenation",
]) {
  await page.goto(base + "/clinical-studies/" + slug);
  assert.ok(await page.locator("main h1").isVisible(), slug);
  assert.equal(
    await page
      .locator('main .atmosphere,main canvas,main video,main img[src*=".gif"]')
      .count(),
    0,
    slug,
  );
  for (const file of await page
    .locator('a[href$=".pdf"]')
    .evaluateAll((links) => links.map((link) => link.href)))
    files.add(file);
}
assert.equal(files.size, 39);
for (const file of files)
  assert.equal((await page.request.head(file)).status(), 200, file);
assert.deepEqual(failures, []);
console.log("Navigation, gallery, facial photos and 39 PDF links passed");
await browser.close();
