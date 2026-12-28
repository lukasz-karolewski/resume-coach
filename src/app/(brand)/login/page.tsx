"use client";

import { FingerprintIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { signIn } from "~/auth-client";
import {
  AuthAlternative,
  AuthAlternatives,
  AuthError,
  AuthField,
  AuthSubmit,
} from "~/components/auth/auth-form";
import { AuthScreen } from "~/components/auth/auth-screen";
import { usePasskeyAutofill } from "~/components/auth/use-passkey-autofill";
import { GoogleIcon } from "~/components/icons";
import { Form } from "~/components/ui/form";
import { isPasskeyPromptDismissed } from "~/lib/passkey-errors";

const PASSKEY_SIGN_IN_FAILED =
  "Passkey sign-in did not finish. Try again, or sign in with your email and password.";

function isOAuthAuthorizationRequest() {
  return new URLSearchParams(window.location.search).has("sig");
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignedIn = () => {
    if (!isOAuthAuthorizationRequest()) {
      router.push("/jobs");
    }
  };

  const passkeyAutofill = usePasskeyAutofill({
    onError: () => setError(PASSKEY_SIGN_IN_FAILED),
    onSignedIn: handleSignedIn,
  });

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    await signIn.email(
      {
        email,
        password,
      },
      {
        onError: (ctx) => {
          setIsLoading(false);
          const message = ctx.error.message?.toLowerCase();
          if (
            message?.includes("credentials") ||
            message?.includes("password") ||
            message?.includes("email")
          ) {
            setError("Invalid email or password. Please try again.");
          } else {
            setError(ctx.error.message ?? "Failed to sign in");
          }
        },
        onRequest: () => {
          setIsLoading(true);
        },
        onSuccess: handleSignedIn,
      },
    );
  };

  const handlePasskeySignIn = async () => {
    setIsLoading(true);
    setError("");

    await passkeyAutofill.stop();
    const { data, error: passkeyError } = await signIn.passkey();
    if (data) {
      handleSignedIn();
      return;
    }

    setIsLoading(false);
    passkeyAutofill.start();
    if (!isPasskeyPromptDismissed(passkeyError)) {
      setError(PASSKEY_SIGN_IN_FAILED);
    }
  };

  const handleGoogleSignIn = async () => {
    await signIn.social({
      callbackURL: "/jobs",
      provider: "google",
    });
  };

  return (
    <AuthScreen
      title="Good, you’re back."
      note="so, what did you get done?"
      footer={
        <>
          New here? <Link href="/signup">Create an account</Link>
        </>
      }
    >
      {error ? <AuthError title="Sign in failed" message={error} /> : null}

      <Form onSubmit={handleEmailSignIn} className="gap-5">
        <AuthField
          id="email"
          label="Email"
          type="email"
          autoComplete="username webauthn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <AuthSubmit disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </AuthSubmit>
      </Form>

      <AuthAlternatives>
        <AuthAlternative disabled={isLoading} onClick={handlePasskeySignIn}>
          <FingerprintIcon />
          Sign in with passkey
        </AuthAlternative>
        <AuthAlternative onClick={handleGoogleSignIn}>
          <GoogleIcon />
          Continue with Google
        </AuthAlternative>
      </AuthAlternatives>
    </AuthScreen>
  );
}
