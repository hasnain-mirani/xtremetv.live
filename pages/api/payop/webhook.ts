import type { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const event = req.body;

  // Verify signature if PayOp sends one (check docs for exact HMAC)
  if (event.payment?.status === "success") {
    await dbConnect();
    const email = event.customer?.email?.toLowerCase();
    if (email) {
      await User.findOneAndUpdate(
        { email },
        {
          status: "active",
          currentPeriodEnd: new Date(Date.now() + 30*24*60*60*1000), // 30 days for monthly
        },
        { upsert: true }
      );
    }
  }

  return res.json({ ok: true });
}
