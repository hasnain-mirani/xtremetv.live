import Link from "next/link";
import { Button } from "@/components/ui/button";

export const PricingTeaser: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-3xl border bg-gradient-to-tr from-indigo-500/10 to-cyan-500/10 p-8 text-center sm:p-12">
        <h3 className="text-2xl font-semibold">Simple pricing, full access</h3>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
          One subscription unlocks live TV, sports and a massive on-demand library. Cancel anytime.
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Link href="/pricing">
            <Button size="lg" className="rounded-xl">See Plans</Button>
          </Link>
          <Link href="/channels">
            <Button size="lg" variant="outline" className="rounded-xl">Browse Channels</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
