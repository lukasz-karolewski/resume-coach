import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import { AuthScreen } from "./auth-screen";

describe("AuthScreen", () => {
  test.each([
    ["focused", { description: "Welcome back", layout: "focused" }],
    ["split", { layout: "split", note: "welcome back" }],
  ] as const)(
    "%s layout names the page and links the logo home",
    (_name, props) => {
      render(
        <AuthScreen title="Sign in" {...props}>
          <p>Form</p>
        </AuthScreen>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Sign in" }),
      ).toBeInTheDocument();
      const home = screen.getByRole("link", { name: "Resume Coach" });
      expect(home).toHaveAttribute("href", "/");
    },
  );
});
