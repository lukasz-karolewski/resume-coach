"use client";

import { useState } from "react";
import { authClient } from "~/auth-client";
import { AuthError } from "~/components/auth/auth-form";
import { Button } from "~/components/ui/button";

export function ConsentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submitDecision = async (accept: boolean) => {
    setIsSubmitting(true);
    setError("");

    const result = await authClient.oauth2.consent({ accept });

    if (result.error) {
      setError(result.error.message ?? "Unable to complete authorization.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      {error ? <AuthError message={error} /> : null}

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          disabled={isSubmitting}
          onClick={() => submitDecision(false)}
          variant="outline"
          className="h-13 border-input bg-card text-[1.0625rem] font-semibold hover:bg-background/25"
        >
          Deny
        </Button>
        <Button
          type="button"
          disabled={isSubmitting}
          onClick={() => submitDecision(true)}
          className="h-13 text-[1.0625rem] font-bold"
        >
          {isSubmitting ? "Authorizing..." : "Allow"}
        </Button>
      </div>
    </div>
  );
}
