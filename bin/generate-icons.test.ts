import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { planIconOutputs } from "./generate-icons";

describe("generate-icons", () => {
  it("is wired to a package script", async () => {
    const { default: packageJson } = await import("../package.json");

    expect(packageJson.scripts.icons).toBe("tsx bin/generate-icons.ts");
  });

  it("keeps the favicon in step with its source svg", () => {
    expect(readFileSync("src/app/icon.svg", "utf8")).toBe(
      readFileSync("assets/icon/icon.svg", "utf8"),
    );
  });

  it("writes manifest icons to public and the apple icon to the app dir", () => {
    expect(planIconOutputs().map(({ path }) => path)).toEqual([
      "public/icons/icon-192.png",
      "public/icons/icon-512.png",
      "public/icons/icon-maskable-512.png",
      "src/app/apple-icon.png",
    ]);
  });
});
