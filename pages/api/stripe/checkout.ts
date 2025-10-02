import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";
import { trialAllowedOnce } from "@/utils/subscription";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { plan = "monthly" } = typeof req.body === "object" ? req.body : {};
    const priceId =
      plan === "yearly" ? process.env.STRIPE_PRICE_YEARLY_ID : process.env.STRIPE_PRICE_MONTHLY_ID;
    if (!priceId) return res.status(400).json({ error: "Missing Stripe price id" });

    const sessionUser = getUserFromRequest(req);
    if (!sessionUser) return res.status(401).json({ error: "Unauthorized: missing uid/email cookies" });

    const TRIAL_DAYS = Number.isFinite(Number(process.env.TRIAL_DAYS))
      ? parseInt(process.env.TRIAL_DAYS as string, 10)
      : 7;

    await dbConnect();
    let user = await User.findOne({ email: sessionUser.email });
    if (!user) {
      user = await User.create({ email: sessionUser.email });
    }

    const trialAllowed = trialAllowedOnce(!!user.trialUsed, TRIAL_DAYS);

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: String(user._id) },
      });
      customerId = customer.id;
      user.stripeCustomerId = customerId;
      await user.save();
    }

    const successBase = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      allow_promotion_codes: true,
      subscription_data: {
        trial_period_days: trialAllowed ? TRIAL_DAYS : undefined,
        metadata: { userId: String(user._id), email: user.email },
      },
      metadata: { userId: String(user._id), email: user.email },
      success_url: `${successBase}/pricing?success=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${successBase}/pricing?canceled=1`,
    });

    return res.status(200).json({ url: session.url });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || "Something went wrong" });
  }
}
