import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { pageMetadata } from "~/app/seo";
import { siteConfig } from "~/app/site-config";
import { landingPageJsonLd, serializeJsonLd } from "~/app/structured-data";
import { auth } from "~/auth";
import { PaperSheet } from "~/components/brand/paper-sheet";
import {
  PencilCircle,
  PencilNote,
  PencilUnderline,
} from "~/components/brand/pencil";
import { buttonVariants } from "~/components/ui/button";
import { Logo } from "~/components/ui/logo";
import { cn } from "~/lib/utils";

const gutter = "px-5 sm:px-[5.5vw] 2xl:px-20";
const headline = "font-display font-black tracking-[-0.045em]";

/** Weak lines from an example resume, and what the log lets the coach write. */
const corrections = [
  {
    after: "Cut deploys from 45 minutes to 8 by moving CI to Kubernetes.",
    before: "Responsible for improving the deployment process.",
    note: "improved how much? your March note has the numbers",
  },
  {
    after: "Mentored two engineers, both promoted in the same cycle.",
    before: "Helped mentor junior engineers.",
    note: "you logged this in April. say it!",
  },
  {
    after: null,
    before: "Passionate team player with excellent communication skills.",
    note: "nothing in your log backs this up. cut",
  },
] as const;

/** The product's own resume. */
const experience = [
  {
    entries: [
      {
        description:
          "Chat about a bullet and watch it change. It tightens and reorders your wording, and says so when your log doesn’t support a claim.",
        title: "Coach",
      },
      {
        description:
          "Every win, filed under the role where it happened, ready for the next resume.",
        title: "Log keeper",
      },
      {
        description:
          "Paste a link to save a posting. Follow it from saved to applied, interview and offer, with notes and resumes attached.",
        title: "Job tracker",
      },
    ],
    note: "what it does all day",
  },
  {
    entries: [
      {
        description:
          "A clean PDF, or a private link that always shows your latest version.",
        title: "Output",
      },
      {
        description:
          "Speaks MCP, so ChatGPT, Claude and other assistants can read and update your resumes.",
        title: "Languages",
      },
    ],
    note: "plays well with others",
  },
] as const;

const pageTitle = `${siteConfig.name}: ${siteConfig.tagline}`;

export const metadata: Metadata = {
  ...pageMetadata({
    description: siteConfig.description,
    path: "/",
    title: pageTitle,
  }),
  // `absolute` skips the root "%s | Resume Coach" template, which would
  // repeat the product name.
  title: { absolute: pageTitle },
};

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/jobs");
  }

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, escaped by serializeJsonLd
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(landingPageJsonLd) }}
      />

      <header className={cn("flex h-22 items-center justify-between", gutter)}>
        <Logo nameVisibility="always" />
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center text-lg font-bold underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </header>

      <main>
        <div className={cn("pt-7 md:pt-14", gutter)}>
          <section className="flex flex-wrap items-end gap-x-16 gap-y-8">
            <h1
              className={cn(
                "min-w-0 flex-[999_1_40rem] text-[clamp(3.25rem,8vw,7.375rem)] leading-[0.93] text-balance",
                headline,
              )}
            >
              Your work is <PencilUnderline>better</PencilUnderline> than your
              resume says.
            </h1>
            <div className="flex flex-[1_1_18.75rem] flex-col items-start gap-6">
              <p className="text-[1.3125rem] leading-normal">
                Keep a log of what you actually did. When a job comes up, the
                coach marks up your resume from it, and never writes in anything
                you didn’t do.
              </p>
              <Link
                href="/signup"
                className={cn(
                  buttonVariants(),
                  "h-13.5 px-7 text-lg font-bold",
                )}
              >
                Start your log
              </Link>
            </div>
          </section>

          <PaperSheet className="mt-11 px-5 py-7 sm:p-[5vw] md:mt-18 2xl:p-18">
            <MarginRow note="for a platform engineer role">
              <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-none font-black tracking-[-0.035em]">
                Alex Moreno
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Software engineer. Example resume
              </p>
            </MarginRow>
            {corrections.map(({ after, before, note }) => (
              <MarginRow key={before} note={note} className="pt-9">
                <p className="font-display text-[clamp(1.1875rem,1.7vw,1.5rem)] leading-snug text-muted-foreground">
                  <del className="decoration-brand decoration-3">{before}</del>
                </p>
                {after ? (
                  <p className="mt-1.5 font-display text-[clamp(1.375rem,2.1vw,1.875rem)] leading-[1.3] font-semibold tracking-[-0.012em]">
                    <ins className="no-underline">{after}</ins>
                  </p>
                ) : null}
              </MarginRow>
            ))}
          </PaperSheet>

          <section className="flex flex-wrap items-center gap-x-22 gap-y-10 py-18 md:py-32">
            <div className="flex-[1_1_20rem] md:flex-[1_1_26rem]">
              <h2
                className={cn(
                  "text-[clamp(2.25rem,4.6vw,4.125rem)] leading-none text-balance",
                  headline,
                )}
              >
                It starts with a note you nearly didn’t write.
              </h2>
              <p className="mt-5 max-w-[58ch] text-xl leading-normal">
                The numbers and names that make a resume convincing are the
                first things you forget. Log them under each role while they’re
                fresh. Rough is fine.
              </p>
            </div>
            <div className="relative min-h-82 min-w-0 flex-[1_1_20rem] font-display">
              <PaperSheet className="absolute top-0 right-0 left-[14%] rotate-3 px-7 pt-6 pb-22">
                <p className="font-ui text-base text-muted-foreground">Apr 3</p>
                <p className="mt-1 text-[1.4375rem] leading-[1.3]">
                  Priya + Tom both promoted!
                </p>
              </PaperSheet>
              <PaperSheet className="absolute top-31 right-[8%] left-0 -rotate-2 px-7 pt-6 pb-8">
                <p className="font-ui text-base text-muted-foreground">
                  Mar 12
                </p>
                <p className="mt-1 text-[clamp(1.5rem,2.2vw,1.9375rem)] leading-tight">
                  moved CI to k8s runners. deploys{" "}
                  <PencilCircle>45 min → 8</PencilCircle>
                </p>
              </PaperSheet>
            </div>
          </section>

          <PaperSheet className="mb-18 px-5 py-8 sm:p-[5vw] md:mb-32 2xl:p-18">
            <MarginRow note="yes, this page is a resume too" noteFirst>
              <h2
                className={cn(
                  "text-[clamp(2.25rem,4.6vw,4.125rem)] leading-none",
                  headline,
                )}
              >
                {siteConfig.name}
              </h2>
              <p className="mt-4 max-w-[58ch] text-xl leading-normal text-muted-foreground">
                Editor, record keeper and job tracker for people who would
                rather be doing the work.
              </p>
            </MarginRow>
            {experience.map(({ entries, note }) => (
              <MarginRow key={note} note={note} noteFirst className="pt-12">
                <ul>
                  {entries.map(({ description, title }) => (
                    <li key={title} className="border-t border-foreground py-5">
                      <h3 className="font-display text-[1.6875rem] leading-tight font-semibold tracking-[-0.02em]">
                        {title}
                      </h3>
                      <p className="mt-1.5 max-w-[58ch] text-lg leading-normal text-muted-foreground">
                        {description}
                      </p>
                    </li>
                  ))}
                </ul>
              </MarginRow>
            ))}
          </PaperSheet>
        </div>

        <section
          className={cn(
            "flex flex-wrap items-end justify-between gap-x-16 gap-y-8 bg-primary py-14 text-primary-foreground md:py-[7vw] 2xl:py-26",
            gutter,
          )}
        >
          <h2
            className={cn(
              "max-w-[12ch] text-[clamp(2.75rem,6.8vw,6.25rem)] leading-[0.95] text-balance",
              headline,
            )}
          >
            Write down one good thing you did.
          </h2>
          <Link
            href="/signup"
            className={cn(
              buttonVariants(),
              "h-15 bg-card px-7 text-[1.1875rem] font-bold text-primary hover:bg-card/90 focus-visible:ring-white/70",
            )}
          >
            Start your log
          </Link>
        </section>
      </main>

      <footer
        className={cn(
          "flex flex-wrap items-center justify-between gap-x-8 gap-y-4 bg-card py-8 text-muted-foreground",
          gutter,
        )}
      >
        <Logo nameVisibility="always" className="text-xl text-foreground" />
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
      </footer>
    </div>
  );
}

type MarginRowProps = {
  children: ReactNode;
  className?: string;
  note: string;
  /** On phones the note stacks; corrections read after the line they correct. */
  noteFirst?: boolean;
};

/** A line of a resume with the coach's handwriting in the left margin. */
function MarginRow({ children, className, note, noteFirst }: MarginRowProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-x-12 gap-y-1.5 md:flex-row-reverse md:justify-end",
        className,
      )}
    >
      <div className="min-w-0 md:flex-1">{children}</div>
      <PencilNote
        className={cn("pl-9 md:w-50 md:shrink-0 md:pl-0", {
          "max-md:order-first": noteFirst,
        })}
      >
        {note}
      </PencilNote>
    </div>
  );
}
