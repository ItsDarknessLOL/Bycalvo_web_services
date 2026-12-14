declare global {
  namespace Cloudflare {
    interface Env {
      PAYPAL_CLIENT_ID?: string;
      PAYPAL_CLIENT_SECRET?: string;
      PAYPAL_ENVIRONMENT?: string;
      PAYPAL_PLAN_MXN_50?: string;
      PAYPAL_PLAN_MXN_100?: string;
      PAYPAL_PLAN_MXN_250?: string;
    }
  }
}

export {};
