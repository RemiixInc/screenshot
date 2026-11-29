import chromium from "@sparticuz/chromium";
import puppeteer, { type Browser } from "puppeteer-core";

let browserPromise: Promise<Browser> | null = null;

// Reuse one browser across warm invocations; relaunch if it has died.
async function getBrowser(): Promise<Browser> {
  if (browserPromise) {
    const browser = await browserPromise.catch(() => null);
    if (browser?.connected) return browser;
  }
  browserPromise = (async () =>
    puppeteer.launch({
      args: await puppeteer.defaultArgs({ args: chromium.args, headless: "shell" }),
      executablePath: await chromium.executablePath(),
      headless: "shell",
    }))();
  return browserPromise;
}

export async function getScreenshot(url: string, width: number, height: number): Promise<Uint8Array> {
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    await page.setViewport({ width, height, deviceScaleFactor: 2 });
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30_000 });
    return await page.screenshot({ type: "png" });
  } finally {
    await page.close().catch(() => {});
  }
}
