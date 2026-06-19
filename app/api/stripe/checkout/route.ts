import { getStripe, PLANS } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { uid, email } = await req.json();
    if (!uid || !email) return NextResponse.json({ error: "UID/email required" }, { status: 400 });

    const stripe = getStripe();
    const origin = req.headers.get("origin") ?? "https://buildflow-ai-six.vercel.app";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: PLANS.basic.priceId, quantity: 1 }],
      customer_email: email,
      metadata: { uid },
      success_url: `${origin}/dashboard?upgraded=1`,
      cancel_url: `${origin}/dashboard/upgrade?canceled=1`,
      locale: "ja",
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout error:", e);
    return NextResponse.json({ error: "チェックアウトの作成に失敗しました" }, { status: 500 });
  }
}
