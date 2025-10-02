"use client";
import { useEffect, useState } from "react";

export default function Account() {
  const [data, setData] = useState<any>(null);

  useEffect(() => { (async () => {
    const res = await fetch("/api/me"); setData(await res.json());
  })(); }, []);

  const openPortal = async () => {
    if (!data?.user?.stripeCustomerId) return alert("No customer on file");
    const r = await fetch("/api/stripe/portal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId: data.user.stripeCustomerId }),
    });
    const j = await r.json();
    if (j.url) window.location.href = j.url;
  };

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold mb-4">Account</h1>
      {data?.user ? (
        <div className="space-y-2 text-sm">
          <div><b>Email:</b> {data.user.email}</div>
          <div><b>Status:</b> {data.user.status}</div>
          {data.user.trialEnd && <div><b>Trial ends:</b> {new Date(data.user.trialEnd).toLocaleString()}</div>}
          {data.user.currentPeriodEnd && <div><b>Current period ends:</b> {new Date(data.user.currentPeriodEnd).toLocaleString()}</div>}
          <button onClick={openPortal} className="mt-4 rounded-xl bg-black px-4 py-2 text-white">Manage Billing</button>
        </div>
      ) : (
        <p className="text-gray-600">No subscription found. Start a free trial from the pricing page.</p>
      )}
    </main>
  );
}
