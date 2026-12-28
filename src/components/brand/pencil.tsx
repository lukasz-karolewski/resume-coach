import type { ComponentProps, ReactNode } from "react";

import { cn } from "~/lib/utils";

/** The coach's red handwriting. */
export function PencilNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "font-pencil text-[2.0625rem] leading-[0.92] text-brand",
        className,
      )}
      {...props}
    />
  );
}

type PencilStrokeProps = { className: string; d: string; viewBox: string };

/** Stretches to its box while the line keeps one thickness. */
function PencilStroke({ className, d, viewBox }: PencilStrokeProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute overflow-visible stroke-brand",
        className,
      )}
      fill="none"
      preserveAspectRatio="none"
      strokeLinecap="round"
      strokeWidth="5"
      viewBox={viewBox}
    >
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function PencilUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <PencilStroke
        className="-bottom-[0.1em] left-[-2%] h-[0.2em] w-[104%]"
        d="M4 14C60 4 150 3 296 9M288 11C190 12 110 16 40 24"
        viewBox="0 0 300 28"
      />
    </span>
  );
}

export function PencilCircle({ children }: { children: ReactNode }) {
  return (
    <span className="relative mx-[0.15em] inline-block whitespace-nowrap">
      {children}
      <PencilStroke
        className="-top-[8%] left-[-8%] h-[120%] w-[116%]"
        d="M150 6C60 0 6 18 8 42 10 74 80 84 160 80 250 76 296 60 292 36 288 10 200 0 110 10"
        viewBox="0 0 300 86"
      />
    </span>
  );
}
