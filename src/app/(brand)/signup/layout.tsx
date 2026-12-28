import type { Metadata } from "next";
import { pageMetadata } from "~/app/seo";
import { siteConfig } from "~/app/site-config";

export const metadata: Metadata = {
  ...pageMetadata({
    description:
      "Create a Resume Coach account to log the work you do, track job applications and get resumes tailored from what you actually did.",
    path: "/signup",
    title: `Create account | ${siteConfig.name}`,
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: "Create account",
};

export default function SignUpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
