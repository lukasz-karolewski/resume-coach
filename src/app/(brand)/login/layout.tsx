import type { Metadata } from "next";
import { pageMetadata } from "~/app/seo";
import { siteConfig } from "~/app/site-config";

export const metadata: Metadata = {
  ...pageMetadata({
    description:
      "Sign in to Resume Coach to add to your log, track job applications and mark up your resume for the next role.",
    path: "/login",
    title: `Sign in | ${siteConfig.name}`,
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: "Sign in",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
