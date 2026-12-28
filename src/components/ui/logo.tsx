import Link from "next/link";

import { siteConfig } from "~/app/site-config";
import { LogoMark } from "~/components/icons";
import { cn } from "~/lib/utils";

type LogoProps = {
  className?: string;
  /** "responsive" keeps the name for screen readers but hides it below `sm`. */
  nameVisibility?: "always" | "responsive";
};

/** The product mark next to the product name, linking home. */
export function Logo({ className, nameVisibility = "responsive" }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-2xl leading-none font-black tracking-[-0.035em] whitespace-nowrap",
        className,
      )}
    >
      <LogoMark className="size-9 shrink-0" />
      <span
        className={cn(
          nameVisibility === "responsive" && "sr-only sm:not-sr-only",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
