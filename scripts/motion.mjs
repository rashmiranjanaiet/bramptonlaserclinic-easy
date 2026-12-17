import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 1100, height: 800 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text().slice(0, 600));
});
page.setDefaultTimeout(9000);
try {
  await page.goto(
    (process.env.BASE_URL || "http://127.0.0.1:3100") + "/motion",
    { waitUntil: "networkidle" },
  );
  for (let n = 1; n <= 101; n++) {
    if (n > 1) await page.getByRole("button", { name: "Next effect" }).click();
    const area = page.locator('[data-effect="' + n + '"]');
    await area.waitFor();
    if ((n >= 41 && n <= 60) || n >= 81) {
      await area.locator("canvas").waitFor();
      await page.waitForTimeout(n === 97 ? 700 : 180);
      assert.equal(
        await area.getByText("Preview unavailable", { exact: false }).count(),
        0,
      );
    }
    if (
      (n >= 31 && n <= 40) ||
      [44, 45, 48, 54, 85, 88, 94, 95, 99].includes(n)
    )
      await area.hover();
    if (n >= 71 && n <= 80 && ![77, 78].includes(n))
      await area.locator("button").click();
    if (n === 96 || n === 100) {
      await area.locator("button").click();
      await page.waitForTimeout(350);
    }
    if (n % 10 === 0 || n === 101) console.log("Reached effect", n);
    assert.deepEqual(errors, [], JSON.stringify([n, errors]));
  }
  await page.getByRole("button", { name: "Replay" }).click();
  await page.getByRole("button", { name: "Previous effect" }).click();
  await page.locator(".chooser select").selectOption("2");
  await page.locator(".chooser button").last().click();
  await page.locator('[data-effect="30"]').waitFor();
} finally {
  await browser.close();
}
