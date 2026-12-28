import { siteConfig } from "~/app/site-config";

const organizationId = `${siteConfig.url}/#organization`;

/** schema.org graph describing the public site and the app it offers. */
const landingPageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": organizationId,
      "@type": "Organization",
      logo: `${siteConfig.url}/icons/icon-512.png`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    {
      "@id": `${siteConfig.url}/#website`,
      "@type": "WebSite",
      description: siteConfig.description,
      inLanguage: "en",
      name: siteConfig.name,
      publisher: { "@id": organizationId },
      url: siteConfig.url,
    },
    {
      "@id": `${siteConfig.url}/#app`,
      "@type": "WebApplication",
      applicationCategory: "BusinessApplication",
      browserRequirements: "Requires JavaScript",
      description: siteConfig.description,
      featureList: [
        "Accomplishment log filed under each role",
        "Job application tracker, from saved posting to offer",
        "Tailored resumes written only from your logged accomplishments",
        "AI coach that edits your resume as you chat",
        "PDF export and private resume links",
        "Works with ChatGPT, Claude and other assistants over MCP",
      ],
      image: `${siteConfig.url}/icons/icon-512.png`,
      name: siteConfig.name,
      operatingSystem: "Any",
      publisher: { "@id": organizationId },
      url: siteConfig.url,
    },
  ],
};

/**
 * Serializes JSON-LD for a `<script>` tag. `JSON.stringify` leaves `<` alone,
 * so a `</script>` in any value would close the tag early; escape it.
 */
function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export { landingPageJsonLd, serializeJsonLd };
