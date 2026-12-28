"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { signIn, signUp } from "~/auth-client";
import {
  AuthAlternative,
  AuthAlternatives,
  AuthError,
  AuthField,
  AuthSubmit,
} from "~/components/auth/auth-form";
import { AuthScreen } from "~/components/auth/auth-screen";
import { GoogleIcon } from "~/components/icons";
import { Form } from "~/components/ui/form";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    await signUp.email(
      {
        email,
        name,
        password,
      },
      {
        onError: (ctx) => {
          setIsLoading(false);
          const message = ctx.error.message?.toLowerCase();
          if (
            message?.includes("already") ||
            message?.includes("exists") ||
            message?.includes("duplicate")
          ) {
            setError(
              "This email is already registered. Please sign in instead.",
            );
          } else {
            setError(ctx.error.message ?? "Failed to sign up");
          }
        },
        onRequest: () => {
          setIsLoading(true);
        },
        onSuccess: () => {
          router.push("/jobs");
        },
      },
    );
  };

  const handleGoogleSignIn = async () => {
    await signIn.social({
      callbackURL: "/jobs",
      provider: "google",
    });
  };

  return (
    <AuthScreen
      title="Let’s start your record."
      note="rough notes are fine. that’s what I’m for"
      footer={
        <>
          Already have an account? <Link href="/login">Sign in</Link>
        </>
      }
    >
      {error ? <AuthError title="Sign up failed" message={error} /> : null}

      <Form onSubmit={handleEmailSignUp} className="gap-5">
        <AuthField
          id="name"
          label="Name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
        />
        <AuthField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hint="At least 8 characters"
          minLength={8}
          required
        />
        <AuthSubmit disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </AuthSubmit>
      </Form>

      <AuthAlternatives>
        <AuthAlternative onClick={handleGoogleSignIn}>
          <GoogleIcon />
          Continue with Google
        </AuthAlternative>
      </AuthAlternatives>
    </AuthScreen>
  );
}
