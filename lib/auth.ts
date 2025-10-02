import type { NextApiRequest } from "next";

export type SessionUser = { id: string; email: string } | null;

/** Demo: read user from cookies (uid, email). Replace with your auth provider. */
export function getUserFromRequest(req: NextApiRequest): SessionUser {
  const uid = req.cookies?.uid || "";
  const email = req.cookies?.email || "";
  if (!uid || !email) return null;
  return { id: uid, email };
}
