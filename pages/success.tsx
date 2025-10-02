import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Success() {
  const { query } = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const id = query.session_id as string | undefined;
    if (!id) return;
    (async () => {
      const res = await fetch(`/api/stripe/session?id=${id}`);
      const data = await res.json();
      if (data.email) {
        // keep for /api/me:
        document.cookie = `uemail=${encodeURIComponent(data.email)}; Path=/; Max-Age=${60*60*24*365}`;
      }
      if (data.customerId) {
        document.cookie = `scid=${encodeURIComponent(data.customerId)}; Path=/; Max-Age=${60*60*24*365}`;
      }
      setEmail(data.email || null);
    })();
  }, [query.session_id]);

  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <h1 className="text-2xl font-bold mb-2">You're all set!</h1>
      <p className="text-gray-600">Thanks for subscribing{email ? `, ${email}` : ""}. Enjoy your trial/full access.</p>
      <a href="/account" className="mt-6 inline-block rounded-xl bg-black px-4 py-2 text-white">Go to Account</a>
    </main>
  );
}
