import type { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import { stripe } from "@/lib/stripe";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import { Subscription } from "@/models/Subscription";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const sig = req.headers["stripe-signature"] as string | undefined;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !whSecret) {
    return res.status(400).send("No signature");
  }

  let event: any;
  try {
    const buf = await getRawBody(req);
    event = stripe.webhooks.constructEvent(buf, sig, whSecret);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  await dbConnect();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any;
        const subId = session.subscription as string;
        const customerId = session.customer as string;
        const sub = await stripe.subscriptions.retrieve(subId);
        const priceId = sub.items.data[0]?.price?.id as string;
        const trialEndsAt = sub.trial_end ? new Date(sub.trial_end * 1000) : null;

        let user = await User.findOne({ stripeCustomerId: customerId });
        if (!user && session.customer_details?.email) {
          user = await User.findOne({ email: session.customer_details.email });
        }
        if (!user) throw new Error("User not found for checkout session");

        user.subscriptionStatus = sub.status as any;
        if (sub.status === "trialing") user.trialUsed = true;
        user.stripeCustomerId = customerId;
        await user.save();

        await Subscription.findOneAndUpdate(
          { stripeSubscriptionId: subId },
          {
            userId: user._id,
            stripeSubscriptionId: subId,
            stripePriceId: priceId,
            status: sub.status,
            currentPeriodStart: new Date(sub.current_period_start * 1000),
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
            cancelAtPeriodEnd: sub.cancel_at_period_end || false,
            trialEndsAt,
          },
          { upsert: true }
        );
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const sub = event.data.object as any;
        const subId = sub.id as string;
        const customerId = sub.customer as string;
        const priceId = sub.items?.data?.[0]?.price?.id as string;
        const trialEndsAt = sub.trial_end ? new Date(sub.trial_end * 1000) : null;

        const user = await User.findOne({ stripeCustomerId: customerId });
        if (user) {
          user.subscriptionStatus = sub.status as any;
          if (sub.status === "trialing") user.trialUsed = true;
          await user.save();
        }

        await Subscription.findOneAndUpdate(
          { stripeSubscriptionId: subId },
          {
            userId: user?._id,
            stripeSubscriptionId: subId,
            stripePriceId: priceId,
            status: sub.status,
            currentPeriodStart: new Date(sub.current_period_start * 1000),
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
            cancelAtPeriodEnd: sub.cancel_at_period_end || false,
            trialEndsAt,
          },
          { upsert: true }
        );
        break;
      }

      default:
        break;
    }
  } catch (e: any) {
    return res.status(200).json({ received: true, error: e.message });
  }

  return res.status(200).json({ received: true });
}
