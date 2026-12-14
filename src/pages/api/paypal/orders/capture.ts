import {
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
    !("orderID" in payload) ||
    typeof payload.orderID !== "string" ||
    !/^[A-Za-z0-9-]{8,64}$/.test(payload.orderID)
  ) {
    return jsonResponse({ error: "La orden de pago no es válida." }, 400);
  }

  const settings = getPayPalSettings();

  if (!settings.clientId || !settings.clientSecret) {
    return jsonResponse(
      { error: "Los pagos todavía no están configurados." },
      503,
    );
  }

  const accessToken = await getPayPalAccessToken(settings);
  const orderUrl = `${settings.apiBase}/v2/checkout/orders/${encodeURIComponent(payload.orderID)}`;
  const orderResponse = await fetch(orderUrl, {
    headers: { authorization: `Bearer ${accessToken}` },
  });

  if (!orderResponse.ok) {
    console.error(`PayPal order lookup failed with status ${orderResponse.status}.`);
    return jsonResponse({ error: "No se pudo verificar la orden." }, 502);
  }

  const order = (await orderResponse.json()) as {
    status?: string;
    purchase_units?: Array<{ custom_id?: string }>;
  };

  if (
    order.status !== "APPROVED" ||
    !order.purchase_units?.some(
      (unit) => unit.custom_id === "bycalvo-donation",
    )
  ) {
    return jsonResponse(
      { error: "La orden no corresponde a una donación aprobada." },
      400,
    );
  }

  const captureResponse = await fetch(`${orderUrl}/capture`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${accessToken}`,
      "content-type": "application/json",
    },
    body: "{}",
  });

  if (!captureResponse.ok) {
    console.error(
      `PayPal order capture failed with status ${captureResponse.status}.`,
    );
    return jsonResponse({ error: "No se pudo completar el pago." }, 502);
  }

  const capture = (await captureResponse.json()) as { status?: string };

  if (capture.status !== "COMPLETED") {
    return jsonResponse({ error: "PayPal no confirmó el pago." }, 409);
  }

  return jsonResponse({ status: "COMPLETED" });
}
