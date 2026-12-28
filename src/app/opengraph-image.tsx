import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { shareImage } from "~/app/seo";
import { siteConfig } from "~/app/site-config";

export const alt = shareImage.alt;
export const size = { height: shareImage.height, width: shareImage.width };
export const contentType = "image/png";

const underline = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 28" preserveAspectRatio="none" fill="none" stroke="#c8200f" stroke-width="4" stroke-linecap="round"><path d="M4 14C60 4 150 3 296 9M288 11C190 12 110 16 40 24"/></svg>`;

/** Share card shown when a link to the site is posted. */
export default async function Image() {
  // Literal paths keep build tracing scoped to these files.
  const fonts = join(process.cwd(), "public", "fonts");
  const [icon, text, display] = await Promise.all([
    readFile(join(process.cwd(), "src", "app", "icon.svg")),
    readFile(join(fonts, "noto-serif", "NotoSerif-Regular.ttf")),
    readFile(join(fonts, "source-serif", "SourceSerif4-Black.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        background: "#bfcbd6",
        color: "#18202e",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Noto Serif",
        height: "100%",
        justifyContent: "space-between",
        padding: 72,
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: 24 }}>
        {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img tags, not next/image */}
        <img
          alt=""
          height={84}
          src={`data:image/svg+xml;base64,${icon.toString("base64")}`}
          width={84}
        />
        <div
          style={{
            fontFamily: "Source Serif",
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: -1.7,
          }}
        >
          {siteConfig.name}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Source Serif",
            fontSize: 112,
            fontWeight: 900,
            letterSpacing: -5,
            lineHeight: 0.98,
          }}
        >
          <div>Your work is better</div>
          {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img tags, not next/image */}
          <img
            alt=""
            height={25}
            src={`data:image/svg+xml;base64,${Buffer.from(underline).toString("base64")}`}
            style={{ left: 566, position: "absolute", top: 92 }}
            width={290}
          />
          <div>than your resume says.</div>
        </div>
        <div style={{ fontSize: 32 }}>
          The resume coach that never makes anything up.
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { data: text, name: "Noto Serif", style: "normal", weight: 400 },
        { data: display, name: "Source Serif", style: "normal", weight: 900 },
      ],
    },
  );
}
