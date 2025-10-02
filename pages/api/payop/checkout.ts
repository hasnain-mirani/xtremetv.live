import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import crypto from "crypto";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { plan, email } = req.body as { plan: "monthly" | "yearly"; email: string };

  const amount = plan === "yearly" ? 120 : 15; // USD
  const orderId = `${Date.now()}-${Math.floor(Math.random()*1000)}`;

  const data = {
    publicKey: process.env.PAYOP_PUBLIC_KEY!,
    order: {
      id: orderId,
      amount,
      currency: "USD",
      items: [{ name: `${plan} IPTV`, price: amount, quantity: 1 }],
      description: `IPTV ${plan} subscription`,
    },
    customer: { email },
    resultUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    failPath: "/pricing",
  };

  // Sign payload
  const signature = crypto
    .createHash("sha256")
    .update(Buffer.from(`${data.order.id}:${data.order.amount}:${data.order.currency}:${process.env.PAYOP_SECRET_KEY!}`))
    .digest("hex");

  try {
    const resp = await axios.post("https://payop.com/v1/invoices/create", { ...data, signature });
    return res.json({ url: resp.data.data });
  } catch (e: any) {
    console.error(e.response?.data || e.message);
    return res.status(400).json({ error: "Unable to create PayOp invoice" });
  }
}
