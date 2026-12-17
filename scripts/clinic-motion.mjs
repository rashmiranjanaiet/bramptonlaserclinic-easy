import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 1280, height: 840 },
  reducedMotion: "no-preference",
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error" && m.text().includes("THREE")) errors.push(m.text());
});
const base = process.env.BASE_URL || "http://127.0.0.1:3100";
page.setDefaultTimeout(12000);
const go = async (path) => {
  await page.goto(base + path, { waitUntil: "domcontentloaded" });
};
const wait = (t) => page.waitForTimeout(t);
const $ = (s) => page.locator(s);
const click = async (s) => $(s).first().click();
const jump = async (s) =>
  $(s)
    .first()
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
try {
  await go("/");
  await $(".finder-frame img").evaluate((image) => image.decode());
  const original = await $(".finder-frame img").getAttribute("alt");
  await page.getByRole("button", { name: "Lashes & brows" }).click();
  await $(".finder-related a[href='/treatments/microblading']").waitFor();
  assert.notEqual(await $(".finder-frame img").getAttribute("alt"), original);
  assert.equal(
    await $(".finder-frame img").evaluate(
      (el) => getComputedStyle(el).animationName,
    ),
    "focusPortrait",
  );
  await click(".finder-related a[href='/treatments/microblading']");
  await page.waitForURL("**/treatments/microblading");
  await $(".optics").waitFor();
  await wait(1550);
  await $(".treatment-detail-image").hover();
  await $(".lens-cursor.lit").waitFor();
  await jump(".lash-transition-hero");
  await click(".lash-transition-hero");
  await page.waitForFunction(
    () => document.querySelector(".image-burst")?.width > 300,
  );
  await wait(360);
  assert.ok(
    await $(".image-burst").evaluate(
      (c) =>
        c.width > 300 &&
        c
          .getContext("2d")
          .getImageData(0, 0, c.width, c.height)
          .data.some((x) => x > 0),
    ),
  );
  console.log(
    "Treatment selection, portrait animation, photo shader and particle switch passed",
  );
  await go("/price-list");
  await $('.price-hero [data-scene="53"] canvas').waitFor();
  await go("/treatments");
  await wait(1600);
  assert.equal(
    await $("main .atmosphere, .collection canvas, .collection video").count(),
    0,
  );
  const card = $(".entry").first();
  await card.locator("img").hover();
  assert.ok(
    (
      await card
        .locator(".image-loupe")
        .evaluate((el) => el.style.backgroundImage)
    ).includes("url"),
  );
  const rect = await card.locator("img").boundingBox();
  await page.mouse.move(rect.x + 55, rect.y + 70);
  await page.mouse.down();
  await page.mouse.move(rect.x + 60, rect.y + 90, { steps: 6 });
  await $(".drop-service").waitFor();
  await wait(600);
  const drop = await $(".drop-service").boundingBox();
  await page.mouse.move(drop.x + drop.width * 0.5, drop.y + drop.height * 0.5, {
    steps: 12,
  });
  await page.mouse.up();
  await click(".drop-service.picked a");
  await page.waitForURL("**/location?service=0#consultation");
  await page.waitForFunction(
    () => document.querySelector("form select")?.value === "Laser Hair Removal",
  );
  await jump(".location-main");
  assert.equal(await $(".location-main iframe").count(), 1);
  assert.equal(
    await $(
      "main .host-greeting, main .atmosphere, main canvas, main audio, main video",
    ).count(),
    0,
  );
  assert.equal(
    await page.getByRole("button", { name: /play greeting/i }).count(),
    0,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Tilt, magnifier, drag and drop, form selection and location without greeting passed",
  );
  await go("/treatments/overview");
  await jump(".service-tour");
  await $(".tour-photos[data-ready=true]").waitFor();
  await click(".flight-controls button:last-child");
  assert.equal(
    await $(".tour-label a").getAttribute("href"),
    "/treatments/skin-rejuvenation",
  );
  await $(".tour-photos").press("ArrowLeft");
  assert.equal(
    await $(".tour-label a").getAttribute("href"),
    "/treatments/hair-removal",
  );
  await go("/clinical-studies");
  await jump(".research-card");
  await $(".research-card").first().hover();
  await wait(1000);
  assert.equal(
    await $(".turn-photo")
      .first()
      .evaluate((el) =>
        Math.round(new DOMMatrix(getComputedStyle(el).transform).m11),
      ),
    -1,
  );
  await go("/clinical-studies/before-after");
  await jump("[data-count]");
  await page.waitForFunction(
    () => document.querySelector("[data-count]")?.textContent === "195",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await go("/");
  const picker = page.getByRole("combobox", { name: "Choose a concern" });
  await picker.click();
  const options = page.getByRole("listbox", { name: "Concerns" });
  assert.equal(await options.getByRole("option").count(), 5);
  const background = (el) => getComputedStyle(el).backgroundImage;
  const finderBackground = await $(".finder").evaluate(background);
  assert.notEqual(finderBackground, "none");
  assert.equal(await options.evaluate(background), finderBackground);
  await page.getByRole("option", { name: "Unwanted hair" }).click();
  await $(".finder-action[href='/treatments/hair-removal']").waitFor();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await picker.press("Enter");
  await picker.press("End");
  await picker.press("Escape");
  assert.equal(await picker.innerText(), "Unwanted hair");
  await picker.press("Enter");
  await picker.press("End");
  await picker.press("ArrowUp");
  await picker.press("Enter");
  await $(".finder-action[href='/dermaloca-facials']").waitFor();
  assert.equal(
    await $(".finder-frame img").evaluate(
      (el) => getComputedStyle(el).animationName,
    ),
    "none",
  );
  assert.deepEqual(errors, []);
  console.log(
    "3D tour, research flip, gallery count, mobile treatment finder and reduced motion passed",
  );
} finally {
  if (errors.length) console.error(errors);
  await browser.close();
}
