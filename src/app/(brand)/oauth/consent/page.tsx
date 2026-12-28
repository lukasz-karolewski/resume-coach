import type { Metadata } from "next";
import { headers } from "next/headers";
import { auth } from "~/auth";
import { AuthError } from "~/components/auth/auth-form";
import { AuthScreen } from "~/components/auth/auth-screen";
import { describeScope } from "~/server/lib/oauth";
import { ConsentForm } from "./consent-form";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Approve access",
};

export default async function OAuthConsentPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const values = await searchParams;
  const clientId = Array.isArray(values.client_id)
    ? values.client_id[0]
    : values.client_id;
  const requestedScope = Array.isArray(values.scope)
    ? values.scope[0]
    : values.scope;

  if (!clientId) {
    return (
      <AuthScreen
        description="This authorization request is incomplete or has expired."
        footer="You can close this window and reconnect from your MCP client."
        layout="focused"
        title="Invalid authorization request"
      >
        <AuthError message="A client identifier is required." />
      </AuthScreen>
    );
  }

  const client = await auth.api.getOAuthClientPublic({
    headers: await headers(),
    query: { client_id: clientId },
  });
  const scopes = (requestedScope ?? "mcp:tools").split(" ").filter(Boolean);

  return (
    <AuthScreen
      description={`${client.client_name ?? "An external application"} wants to connect to your Resume Coach account.`}
      footer="You can disconnect this app later from your profile."
      layout="focused"
      title="Allow access?"
    >
      <div className="mb-6 space-y-3">
        <p className="text-[1.0625rem] font-bold">Requested access</p>
        <ul className="divide-y divide-foreground border-y border-foreground">
          {scopes.map((scope) => (
            <li className="py-3 text-lg leading-snug" key={scope}>
              {describeScope(scope)}
            </li>
          ))}
        </ul>
        <p className="text-base text-muted-foreground">
          The client can use Resume Coach tools on your behalf. It only sees
          data owned by your account.
        </p>
      </div>

      <ConsentForm />
    </AuthScreen>
  );
}
