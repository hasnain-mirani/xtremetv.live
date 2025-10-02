import type { NextPage } from "next";
import Head from "next/head";
import PricingGrid from "@/components/pricing/PricingGrid";

const PricingPage: NextPage = () => {
  return (
    <>
      <Head><title>Pricing — IPTV</title></Head>
      
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Choose your plan</h1>
        <PricingGrid />
      </main>
    </>
  );
};

export default PricingPage;
