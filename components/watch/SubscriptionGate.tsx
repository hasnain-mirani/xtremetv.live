"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

type MeResponse = {
  user: { email: string; status: string | null; trialUsed: boolean } | null;
};

const entitledStatuses = new Set(["active", "trialing"]);

const SubscriptionGate: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_APP_URL || "";
    const url = base ? `${base}/api/me` : "/api/me";
    fetch(url, { cache: "no-store" })
      .then((r) => r.json())
      .then((data: MeResponse) => {
        const st = data?.user?.status ?? null;
        setAllowed(entitledStatuses.has(String(st)));
      })
      .catch(() => setAllowed(false));
  }, []);

  if (allowed === null) {
    return <div className="p-4 text-sm text-gray-500">Checking subscription…</div>;
  }

  if (!allowed) {
    return (
      <main className="max-w-xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Subscription required</h1>
        <p className="text-gray-600 mb-4">
          Start your 7-day free trial to watch live channels and VOD.
        </p>
        <Link href="/pricing" className="inline-block rounded-xl bg-black text-white px-4 py-2">
          View plans
        </Link>
      </main>
    );
  }

  return <>{children}</>;
};

export default SubscriptionGate;
