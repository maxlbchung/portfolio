import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { imageMetadata } from "astro/assets/utils";

/**
 * Pixel size of an image in public/, read at build time so the browser can
 * reserve its space before it loads. Remote images return nothing.
 */
export const imageSize = async (image: string): Promise<{ width?: number; height?: number }> => {
  if (/^https?:\/\//.test(image)) return {};
  const file = join(process.cwd(), "public", image.startsWith("/") ? image : `images/${image}`);
  if (!existsSync(file)) return {};
  const { width, height } = await imageMetadata(readFileSync(file), file);
  return { width, height };
};
