import fs from "fs/promises";
import path from "path";
import { imageSize } from "image-size";

export interface ImageDimensions {
  width: number;
  height: number;
  ratio: number; // width / height
}

const FALLBACK: ImageDimensions = { width: 16, height: 9, ratio: 16 / 9 };

export async function getImageDimensions(publicPath: string): Promise<ImageDimensions> {
  try {
    const fullPath = path.join(process.cwd(), "public", publicPath);
    const buffer = await fs.readFile(fullPath);
    const dimensions = imageSize(buffer);

    if (!dimensions.width || !dimensions.height) return FALLBACK;

    return {
      width: dimensions.width,
      height: dimensions.height,
      ratio: dimensions.width / dimensions.height,
    };
  } catch {
    return FALLBACK;
  }
}
