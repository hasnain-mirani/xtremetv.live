import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import { dbConnect } from "@/lib/db";
import { User } from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).send("Method Not Allowed");
  const sessionUser = getUserFromRequest(req);
  if (!sessionUser) return res.status(401).send("Unauthorized");

  await dbConnect();
  const user = await User.findOne({ email: sessionUser.email });
  if (!user?.stripeCustomerId) return res.status(400).send("No Stripe customer");

  const returnUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const session = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${returnUrl}/account`,
  });

  res.writeHead(302, { Location: session.url });
  res.end();
}
