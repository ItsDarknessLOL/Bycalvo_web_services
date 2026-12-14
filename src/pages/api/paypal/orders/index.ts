import {
  getPayPalAccessToken,
  getPayPalSettings,
  jsonResponse,
  normalizeDonationAmount,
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
    !("amount" in payload)
  ) {
    return jsonResponse({ error: "Indica un importe válido." }, 400);
  }

  const amount = normalizeDonationAmount(payload.amount);

  if (!amount) {
    return jsonResponse(
      { error: "La donación debe ser de entre $10 y $50,000 MXN." },
      400,
    );
  }

  const settings = getPayPalSettings();

  if (!settings.clientId || !settings.clientSecret) {
    return jsonResponse(
      { error: "Los pagos todavía no están configurados." },
      503,
    );
  }

  const accessToken = await getPayPalAccessToken(settings);
  const response = await fetch(`${settings.apiBase}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${accessToken}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          custom_id: "bycalvo-donation",
          description: "Donación a Bycalvo Web Services",
          amount: {
            currency_code: "MXN",
            value: amount,
          },
        },
      ],
    }),
  });

  if (!response.ok) {
    console.error(`PayPal order creation failed with status ${response.status}.`);
    return jsonResponse(
      { error: "PayPal no pudo iniciar el pago. Inténtalo de nuevo." },
      502,
    );
  }

  const order = (await response.json()) as { id?: string };

  if (!order.id) {
    console.error("PayPal order creation returned no order ID.");
    return jsonResponse(
      { error: "PayPal no devolvió una orden válida." },
      502,
    );
  }

  return jsonResponse({ id: order.id });
}
