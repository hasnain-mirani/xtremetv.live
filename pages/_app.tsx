// pages/_app.tsx
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

// ⬇️ Make sure these match your actual filenames in /styles
import "../styles/globals.css"; 


import RouteWipe from "@/components/RouteWipe";
import SiteHeader from "@/components/site/SiteHeader";

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [routeLoading, setRouteLoading] = useState(false);

  useEffect(() => {
    const handleStart = (url: string) => { if (url !== router.asPath) setRouteLoading(true); };
    const handleDone = () => setRouteLoading(false);
    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleDone);
    router.events.on("routeChangeError", handleDone);
    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleDone);
      router.events.off("routeChangeError", handleDone);
    };
  }, [router]);

  return (
    <>
      <RouteWipe active={routeLoading} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={router.asPath}
          initial={{ opacity: 0, y: 12, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(2px)" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <SiteHeader />
          <Component {...pageProps} />
          
        </motion.div>
      </AnimatePresence>
    </>
  );
}
