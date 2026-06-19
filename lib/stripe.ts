import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (!_stripe) {
    if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY not set");
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return _stripe;
}

export const PLANS = {
  basic: {
    name: "Basic",
    price: 29800,
    priceId: process.env.STRIPE_BASIC_PRICE_ID ?? "",
    description: "月20案件・AI積算無制限・相見積め機能",
  },
} as const;
