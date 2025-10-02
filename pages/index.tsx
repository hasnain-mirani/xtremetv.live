import type { NextPage } from "next";
import Head from "next/head";
import SiteHeader from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Features } from "@/components/home/Features";
import { Showcase } from "@/components/home/Showcase";
import { Steps } from "@/components/home/Steps";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import HomeHero from "@/components/home/HomeHero";
import BrandMarquee from "@/components/home/BrandMarquee";
import HeroSplit from "@/components/home/HeroSplit";
import RequirementsDevices from "@/components/home/RequirementsDevices";
import PricingSection from "@/components/home/PricingSection";
import ReviewsBlock from "@/components/home/ReviewsBlock";


const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>IPTV — Stream Everything</title>
        <meta name="description" content="Modern IPTV — live channels, sports, and VOD with ultra-fast streaming." />
      </Head>

      <div className="relative">
        {/* background blobs */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        <div className="pointer-events-none absolute top-96 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-fuchsia-500/20 to-rose-500/20 blur-3xl" />
      </div>

    
      <main className="relative z-10">
          <HomeHero />
  
        <Marquee />
        <Features />
          <HeroSplit />
           <RequirementsDevices />
      
        <Steps />
        <PricingSection />
         <ReviewsBlock />
       
        <FAQ />
      </main>
      <SiteFooter />
    </>
  );
};

export default Home;
