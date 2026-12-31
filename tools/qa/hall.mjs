// Serve out/ locally, then run node tools/qa/hall.mjs http://127.0.0.1:4367
// A working plaque and canvas alone don't catch scenery clipping the room.
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const url = new URL("/#gallery", process.argv[2] || "http://127.0.0.1:4367");
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
    await page.goto(url.href, { waitUntil: "networkidle2" });
    await page.waitForSelector(".gallery.live .exhibit", { visible: true });
    await page.waitForSelector(".relief canvas", { visible: true });
    const png = await page.screenshot({ encoding: "base64" });
    const { bars, tiles } = await page.evaluate(async (png) => {
      const image = new Image();
      image.src = "data:image/png;base64," + png;
      await image.decode();
      const canvas = document.createElement("canvas");
      const w = canvas.width = image.width;
      const h = canvas.height = image.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0);
      // Count sharp horizontal changes across the fanlight and phone floor.
      // Sampling a band allows individual bars and grout lines to move.
      function edges(left, top, width, height) {
        const patch = ctx.getImageData(w * left, h * top, w * width, h * height);
        let max = 0;
        for (let y = 0; y < patch.height; y++) {
          let count = 0;
          for (let x = 3; x < patch.width; x++) {
            const i = (y * patch.width + x) * 4 + 1;
            if (Math.abs(patch.data[i] - patch.data[i - 12]) > 30) count++;
          }
          max = Math.max(max, count);
        }
        return max;
      }
      return { bars: edges(0.31, 0.12, 0.38, 0.08), tiles: edges(0.1, 0.79, 0.8, 0.06) };
    }, png);
    assert(bars >= 10, width + "px hall is missing its fanlight");
    if (width === 390) assert(tiles >= 6, "Phone view is missing its marble floor");
    console.log(width + "px gallery passed", { bars, tiles });
    await page.close();
  }
} finally {
  await browser.close();
}
