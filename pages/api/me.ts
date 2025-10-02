import type { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import { isEntitled } from "@/utils/subscription";

function readCookie(req: NextApiRequest, key: string): string | undefined {
  const c = req.headers.cookie || "";
  const m = c.match(new RegExp(`${key}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();
  const scid = readCookie(req, "scid");
  const email = readCookie(req, "uemail");

  let user = null;
  if (scid) user = await User.findOne({ stripeCustomerId: scid });
  if (!user && email) user = await User.findOne({ email: email.toLowerCase() });

  const status = user?.status || "none";
  const entitled = isEntitled(status);

  res.json({
    user: user ? {
      email: user.email,
      name: user.name,
      status: user.status,
      trialEnd: user.trialEnd,
      currentPeriodEnd: user.currentPeriodEnd,
      stripeCustomerId: user.stripeCustomerId,
      stripeSubscriptionId: user.stripeSubscriptionId,
    } : null,
    entitled,
  });
}
