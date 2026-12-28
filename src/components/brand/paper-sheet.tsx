import type { ComponentProps } from "react";

import { cn } from "~/lib/utils";

/** A white sheet lying on the blue-grey desk of the public pages. */
export function PaperSheet({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground shadow-[0_1px_0_#93a3b2,0_24px_50px_-20px_rgb(24_32_46/0.35)]",
        className,
      )}
      {...props}
    />
  );
}
