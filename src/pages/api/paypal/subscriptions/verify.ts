import {
  donationPlans,
  getPayPalAccessToken,
  getPayPalSettings,
  jsonResponse,
} from "../../../../lib/paypal";

export const prerender = false;

export async function POST({ request }: { request: Request }) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "El cuerpo de la solicitud no es válido." }, 400);
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("subscriptionID" in payload) ||
    typeof payload.subscriptionID !== "string" ||
    !/^I-[A-Za-z0-9]+$/.test(payload.subscriptionID)
  ) {
    return jsonResponse(
      { error: "La suscripción no tiene un identificador válido." },
      400,
    );
  }

  const settings = getPayPalSettings();
  const validPlanIds = Object.values(donationPlans).filter(
    (planId): planId is string => Boolean(planId),
  );

  if (!settings.clientId || !settings.clientSecret || validPlanIds.length === 0) {
    return jsonResponse(
      { error: "Las donaciones mensuales todavía no están configuradas." },
      503,
    );
  }

  const accessToken = await getPayPalAccessToken(settings);
  const response = await fetch(
    `${settings.apiBase}/v1/billing/subscriptions/${encodeURIComponent(payload.subscriptionID)}`,
    { headers: { authorization: `Bearer ${accessToken}` } },
  );

  if (!response.ok) {
    console.error(
      `PayPal subscription verification failed with status ${response.status}.`,
    );
    return jsonResponse(
      { error: "No se pudo verificar la suscripción con PayPal." },
      502,
    );
  }

  const subscription = (await response.json()) as {
    status?: string;
    plan_id?: string;
  };

  if (
    subscription.status !== "ACTIVE" ||
    !subscription.plan_id ||
    !validPlanIds.includes(subscription.plan_id)
  ) {
    return jsonResponse(
      { error: "PayPal todavía no confirmó la suscripción." },
      409,
    );
  }

  return jsonResponse({ status: "ACTIVE" });
}
