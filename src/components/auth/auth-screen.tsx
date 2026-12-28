import type { ReactNode } from "react";

import { PaperSheet } from "~/components/brand/paper-sheet";
import { PencilNote } from "~/components/brand/pencil";
import { Logo } from "~/components/ui/logo";
import { cn } from "~/lib/utils";

type AuthScreenProps = {
  children: ReactNode;
  footer?: ReactNode;
  title: string;
} & (
  | {
      /** One centered sheet, for a decision rather than a sign-in. */
      layout: "focused";
      description: string;
    }
  | {
      /** Headline on the desk beside the form's sheet. */
      layout?: "split";
      /** Said by the coach, in handwriting under the headline. */
      note: string;
    }
);

const headline = "font-display font-black tracking-[-0.045em]";

export function AuthScreen(props: AuthScreenProps) {
  const { children, footer, title } = props;
  const footerText = footer ? (
    <p className="mt-6 text-[1.0625rem] text-muted-foreground [&_a]:font-bold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
      {footer}
    </p>
  ) : null;

  return (
    <div className="flex min-h-dvh flex-col overflow-hidden">
      <header className="flex h-22 shrink-0 items-center px-5 sm:px-[5.5vw] 2xl:px-20">
        <Logo nameVisibility="always" />
      </header>

      {props.layout === "focused" ? (
        <main className="flex grow items-center justify-center px-5 pb-22">
          <PaperSheet className="w-full max-w-120 px-6 py-8 sm:px-12 sm:py-11">
            <h1
              className={cn(
                "text-[clamp(2.25rem,3.6vw,3.25rem)] leading-none",
                headline,
              )}
            >
              {title}
            </h1>
            <p className="mt-4 mb-7 text-lg leading-normal text-muted-foreground">
              {props.description}
            </p>
            {children}
            {footerText}
          </PaperSheet>
        </main>
      ) : (
        <main className="flex grow flex-col gap-x-18 gap-y-8 px-5 sm:px-[5.5vw] lg:flex-row lg:justify-center 2xl:px-20">
          <div className="pt-3 lg:max-w-140 lg:flex-1 lg:self-center lg:pb-24">
            <h1
              className={cn(
                "text-[clamp(3.125rem,6.6vw,6rem)] leading-[0.93]",
                headline,
              )}
            >
              {title}
            </h1>
            <PencilNote className="mt-6 origin-left -rotate-3 text-[clamp(2.25rem,3.4vw,3.125rem)] leading-[0.9]">
              {props.note}
            </PencilNote>
          </div>
          {/* The sheet runs off the bottom of the desk. */}
          <PaperSheet className="w-full grow px-6 pt-8 pb-12 sm:px-12 sm:pt-12 lg:max-w-125 lg:grow-0">
            {children}
            {footerText}
          </PaperSheet>
        </main>
      )}
    </div>
  );
}
