const siteConfig = {
  /**
   * Browser chrome on the public pages and the installed app's splash screen;
   * matches `.brand-theme`'s background.
   */
  brandThemeColor: "#bfcbd6",
  description:
    "Keep a log of what you actually did. When a job comes up, the coach marks up your resume from it, and never writes in anything you didn’t do.",
  name: "Resume Coach",
  tagline: "Your work is better than your resume says",
  /** Browser chrome in the signed-in app; matches its light page background. */
  themeColor: "#f8fafc",
  titleTemplate: "%s | Resume Coach",
  url: "https://resume-coach-iota.vercel.app",
} as const;

export { siteConfig };
