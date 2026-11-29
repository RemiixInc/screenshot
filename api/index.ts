import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getScreenshot } from "./_lib/puppeteer.js";

const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 720;
const MAX_DIMENSION = 3840;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parseDimension(value: string | undefined, fallback: number): number {
  const n = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(n, MAX_DIMENSION);
}

function parseUrl(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const rawUrl = first(req.query.url);
  if (!rawUrl) return res.status(400).send("No url query specified.");

  const url = parseUrl(rawUrl);
  if (!url) return res.status(400).send("Invalid url query specified. Use an http(s) URL.");

  const width = parseDimension(first(req.query.width), DEFAULT_WIDTH);
  const height = parseDimension(first(req.query.height), DEFAULT_HEIGHT);

  try {
    const file = await getScreenshot(url.href, width, height);
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "public, immutable, no-transform, s-maxage=86400, max-age=86400");
    return res.status(200).send(Buffer.from(file));
  } catch (error) {
    console.error(error);
    return res.status(500).send("The server encountered an error. You may have inputted an invalid query.");
  }
}
