import {
  donationPlans,
  getPayPalSettings,
  jsonResponse,
} from "../../../lib/paypal";

export const prerender = false;

export function GET() {
  const settings = getPayPalSettings();
  const configured = Boolean(settings.clientId && settings.clientSecret);

  return jsonResponse({
    configured,
    clientId: configured ? settings.clientId : null,
    environment: settings.environment,
    monthlyPlans: {
      50: donationPlans[50] ?? null,
      100: donationPlans[100] ?? null,
      250: donationPlans[250] ?? null,
    },
  });
}
