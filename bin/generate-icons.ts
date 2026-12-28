import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
import {
  type AppIconSource,
  appleIcon,
  manifestIcons,
} from "../src/app/app-icons";

const ICON_ROOT = "assets/icon";

type IconOutput = { path: string; size: number; source: AppIconSource };

export function planIconOutputs(): IconOutput[] {
  return [
    ...manifestIcons.map(({ size, source, src }) => ({
      path: join("public", src),
      size,
      source,
    })),
    { path: "src/app/apple-icon.png", ...appleIcon },
  ];
}

export async function generateIcons(): Promise<void> {
  copyFileSync(join(ICON_ROOT, "icon.svg"), "src/app/icon.svg");

  for (const { path, size, source } of planIconOutputs()) {
    mkdirSync(dirname(path), { recursive: true });
    // Rasterize at a high density so downscaling stays crisp.
    await sharp(join(ICON_ROOT, `${source}.svg`), { density: 384 })
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toFile(path);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await generateIcons();
}
