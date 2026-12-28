const siteConfig = {
  /** Browser chrome on the public pages; matches `.brand-theme`'s background. */
  brandThemeColor: "#bfcbd6",
  description:
    "Log your accomplishments as they happen. When the right role comes along, get a tailored resume built only from work you actually did.",
  name: "Resume Coach",
  tagline: "Log your wins. Get tailored resumes. Nothing made up.",
  /** Browser chrome and PWA splash color; matches the light page background. */
  themeColor: "#f8fafc",
  titleTemplate: "%s | Resume Coach",
  url: "https://resume-coach-iota.vercel.app",
} as const;

export { siteConfig };
