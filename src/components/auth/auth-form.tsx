import type { ComponentProps, ReactNode } from "react";

import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Separator } from "~/components/ui/separator";
import { cn } from "~/lib/utils";

type AuthErrorProps = { message: string; title?: string };

/** Tinted and outlined, so it does not read as another red button. */
export function AuthError({ message, title }: AuthErrorProps) {
  return (
    <Alert
      variant="destructive"
      className="mb-6 border-destructive bg-destructive/8 text-base"
    >
      {title ? <AlertTitle className="font-bold">{title}</AlertTitle> : null}
      <AlertDescription className="text-base">{message}</AlertDescription>
    </Alert>
  );
}

type AuthFieldProps = ComponentProps<typeof Input> & {
  hint?: string;
  id: string;
  label: string;
};

/** A labelled field drawn as a ruled line on the sheet. */
export function AuthField({ hint, id, label, ...props }: AuthFieldProps) {
  const hintId = `${id}-hint`;

  return (
    <div>
      <Label htmlFor={id} className="text-[1.0625rem] font-bold">
        {label}
      </Label>
      <Input
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className="mt-1 h-12.5 rounded-none border-0 border-b-2 border-foreground bg-transparent px-0.5 text-xl focus-visible:border-primary focus-visible:shadow-[0_2px_0_var(--primary)] focus-visible:ring-0 md:text-xl"
        {...props}
      />
      {hint ? (
        <p id={hintId} className="mt-2 text-base text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AuthSubmit({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      type="submit"
      className={cn("mt-2 h-13.5 w-full text-lg font-bold", className)}
      {...props}
    />
  );
}

/** Another way in, such as a passkey or Google. */
export function AuthAlternative({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      type="button"
      variant="outline"
      className={cn(
        "h-13 w-full gap-2.5 border-input bg-card text-[1.0625rem] font-semibold hover:bg-background/25 [&_svg]:size-4.5",
        className,
      )}
      {...props}
    />
  );
}

export function AuthAlternatives({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 flex flex-col gap-4">
      <div className="flex items-center gap-3.5 text-base text-muted-foreground">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </div>
      {children}
    </div>
  );
}
