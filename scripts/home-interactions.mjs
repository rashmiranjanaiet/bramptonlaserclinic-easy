import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({
  viewport: { width: 1280, height: 860 },
  reducedMotion: "reduce",
});
p.setDefaultTimeout(8000);
const base = process.env.BASE_URL || "http://127.0.0.1:3100";
const errors = [];
p.on("pageerror", (e) => errors.push([p.url(), e.message]));
p.on("response", (r) => {
  if (r.url().startsWith(base) && r.status() >= 400) errors.push(r.url());
});
const go = async (r) => {
  assert.equal(
    (await p.goto(base + r, { waitUntil: "domcontentloaded" })).status(),
    200,
  );
  await p.waitForTimeout(300);
};
const click = async (s) => p.locator(s).first().click();
try {
  await go("/");
  const finder = p.locator("#finder-result");
  const services = [
    ["/treatments/skin-rejuvenation", "/price-list#photo-facials"],
    ["/treatments/hair-removal", "/price-list#hair-removal"],
    [
      "/treatments/lash-extensions",
      "/treatments/lash-lift",
      "/treatments/microblading",
    ],
    ["/dermaloca-facials", "/dermaloca-facials#facial-1"],
    ["/treatments/facial-vessels", "/clinical-studies/vascular-lesions"],
  ];
  for (const width of [1280, 390]) {
    await p.setViewportSize({ width, height: 844 });
    const portraits = new Set();
    for (const [i, urls] of services.entries()) {
      if (width > 980) {
        const choice = p.locator(".concern-list button").nth(i);
        await choice.click();
        assert.equal(await choice.getAttribute("aria-pressed"), "true");
      } else {
        const picker = p.getByRole("combobox", { name: "Choose a concern" });
        await picker.click();
        const list = p.getByRole("listbox", { name: "Concerns" });
        await list.getByRole("option").nth(i).click();
        assert.equal(await picker.getAttribute("aria-expanded"), "false");
      }
      portraits.add(
        await p.locator(".finder-frame img").evaluate(async (img) => {
          await img.decode();
          return img.currentSrc;
        }),
      );
      assert.deepEqual(
        await finder
          .locator("a")
          .evaluateAll((links) => links.map((el) => el.getAttribute("href"))),
        urls,
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    assert.equal(portraits.size, services.length);
  }
  await p.setViewportSize({ width: 1280, height: 860 });
  for (const i of [0, 1, 3]) {
    await p.locator(".concern-list button").nth(i).click();
    const url = services[i][1];
    await click(".finder-related a");
    await p.waitForURL(base + url);
    const target = p.locator(url.slice(url.indexOf("#")));
    await target.waitFor();
    await p.waitForFunction(() => {
      const top = document
        .querySelector(":target")
        ?.getBoundingClientRect().top;
      return (
        top >=
          document.querySelector("header").getBoundingClientRect().bottom - 1 &&
        top < innerHeight
      );
    });
    await go("/");
  }
  assert.deepEqual(
    await p
      .locator(".visit-links a")
      .evaluateAll((links) => links.map((el) => el.getAttribute("href"))),
    [
      "/price-list",
      "/clinical-studies/before-after",
      "/clinical-studies",
      "/location",
    ],
  );
  await p.locator(".compare input").press("ArrowRight");
  await click(".results button");
  await click(".menu-toggle");
  assert.equal(await p.locator(".menu-care a").count(), 10);
  await p.locator(".menu-care").getByText("Microblading").click();
  await p.waitForURL("**/treatments/microblading");
  for (const route of ["microblading", "lash-extensions", "lash-lift"]) {
    await go("/treatments/" + route);
    await click(".lash-transition-hero");
    assert.equal(
      await p.locator(".lash-transition-hero").getAttribute("aria-pressed"),
      "true",
    );
    await click(".lash-transition-hero");
  }
  await go("/treatments");
  for (const i of [1, 2, 3, 0]) {
    await p.locator(".filters button").nth(i).click();
    assert.equal(await p.locator(".entry").count(), [9, 5, 3, 1][i]);
  }
  for (const btn of await p.locator(".anatomy-list button").all()) {
    await btn.click();
    assert.equal(
      await btn.innerText(),
      await p.locator(".anatomy-detail h3").innerText(),
    );
  }
  await p.locator(".anatomy-model canvas").waitFor();
  console.log(
    "Treatment finder, menu, filters, treatment photos and anatomy passed",
  );
  for (const route of ["skin-rejuvenation", "facial-vessels"]) {
    await go("/treatments/" + route);
    for (const range of await p.locator("input[type=range]:visible").all()) {
      await range.press("ArrowLeft");
    }
    for (const enlarge of await p.locator(".skin-comparison-enlarge").all()) {
      await enlarge.click();
      await click("dialog[open] button");
    }
  }
  await go("/clinical-studies");
  await click("main button:last-child");
  await click("main button");
  await go("/clinical-studies/before-after");
  const photos = p.locator("figure button[aria-label^=Enlarge]");
  assert.equal(await photos.count(), 195);
  for (const photo of await photos.all()) {
    await photo.evaluate((el) => el.click());
    const dialog = p.locator("[role=dialog]");
    await dialog.waitFor();
    await dialog.locator("img").evaluate((img) => img.decode());
    await p.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
  }
  await photos.first().click();
  for (const action of [
    "Pause slideshow",
    "Next image",
    "Previous image",
    "Play slideshow",
    "Close slideshow",
  ])
    await click('button[aria-label="' + action + '"]');
  console.log(
    "All gallery photos, slideshow controls and comparison dialogs passed",
  );
  await go("/location");
  await click("form button");
  assert.equal(
    await p.locator("form").evaluate((e) => e.checkValidity()),
    false,
  );
  await p.fill("[name=name]", "Test User");
  await p.fill("[name=email]", "test@example.com");
  await p.fill("[name=phone]", "6475550100");
  await p.selectOption("form select", { index: 1 });
  await click("form button");
  assert.match(
    await p.locator("[role=status]").innerText(),
    /Nothing has been sent/,
  );
  console.log("Local consultation form passed");
  const links = new Set();
  for (const route of Object.keys(
    JSON.parse(readFileSync(".next/prerender-manifest.json")).routes,
  ).filter((x) => !/^\/(?:_|.*\.|gallery)/.test(x))) {
    await go(route);
    const hrefs = await p
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const href of hrefs.filter((h) => h?.startsWith("/")))
      links.add(href.split("#")[0]);
    for (const width of [1280, 1024, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 840 });
      await p.waitForTimeout(70);
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 1) errors.push([route, width, overflow]);
    }
  }
  for (const href of links)
    assert.equal((await p.request.head(base + href)).status(), 200, href);
  const inventory = readFileSync("data/originalImages.ts", "utf8");
  for (const [, src] of inventory.matchAll(/src: "([^"]+)"/g))
    assert.ok(existsSync("public" + decodeURIComponent(src)), src);
  console.log("Local links and image inventory checked");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
