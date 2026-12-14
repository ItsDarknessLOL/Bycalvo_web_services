import { env } from "cloudflare:workers";

export const donationPlans = {
  50: env.PAYPAL_PLAN_MXN_50,
  100: env.PAYPAL_PLAN_MXN_100,
  250: env.PAYPAL_PLAN_MXN_250,
} as const;

export function getPayPalSettings() {
  const environment = env.PAYPAL_ENVIRONMENT || "sandbox";

  if (environment !== "sandbox" && environment !== "live") {
    throw new Error("PAYPAL_ENVIRONMENT must be sandbox or live.");
  }

  return {
    clientId: env.PAYPAL_CLIENT_ID,
    clientSecret: env.PAYPAL_CLIENT_SECRET,
    environment,
    apiBase:
      environment === "live"
        ? "https://api-m.paypal.com"
        : "https://api-m.sandbox.paypal.com",
  };
}

export async function getPayPalAccessToken(
  settings: ReturnType<typeof getPayPalSettings>,
) {
  if (!settings.clientId || !settings.clientSecret) {
    throw new Error("PayPal credentials are not configured.");
  }

  const response = await fetch(`${settings.apiBase}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      authorization: `Basic ${btoa(`${settings.clientId}:${settings.clientSecret}`)}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) {
    console.error(`PayPal authentication failed with status ${response.status}.`);
    throw new Error("PayPal authentication failed.");
  }

  const data = (await response.json()) as { access_token?: string };

  if (!data.access_token) {
    throw new Error("PayPal did not return an access token.");
  }

  return data.access_token;
}

export function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "cache-control": "no-store",
      "content-type": "application/json; charset=utf-8",
    },
  });
}

export function normalizeDonationAmount(value: unknown) {
  if (typeof value !== "string" || !/^\d{1,5}(?:\.\d{1,2})?$/.test(value)) {
    return null;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount) || amount < 10 || amount > 50000) {
    return null;
  }

  return amount.toFixed(2);
}
