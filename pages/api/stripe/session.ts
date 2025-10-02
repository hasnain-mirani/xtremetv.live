import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = req.query.id as string;
  if (!id) return res.status(400).json({ error: "session id required" });

  const s = await stripe.checkout.sessions.retrieve(id, { expand: ["customer", "customer_details"] });
  const email =
    s.customer_details?.email ||
    (typeof s.customer !== "string" && s.customer && !(s.customer as any).deleted
      ? (s.customer as { email?: string }).email
      : undefined);
  const customerId = typeof s.customer === "string" ? s.customer : s.customer?.id;
  return res.status(200).json({ email, customerId });
}
