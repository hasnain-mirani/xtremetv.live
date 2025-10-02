import type { NextPage } from "next";
import Head from "next/head";
import SubscriptionGate from "@/components/watch/SubscriptionGate";
import VideoPlayer from "@/components/watch/VideoPlayer";
import { useRouter } from "next/router";

const WatchPage: NextPage = () => {
  const router = useRouter();
  const channel = router.query.channel as string | undefined;

  return (
    <>
      <Head><title>Watch — IPTV</title></Head>
      <SubscriptionGate>
        <main className="p-4 space-y-4 max-w-5xl mx-auto">
          <h1 className="text-xl font-semibold">Watching: {channel ?? "…"}</h1>
          <VideoPlayer src={`/streams/${channel ?? "sample"}.m3u8`} />
        </main>
      </SubscriptionGate>
    </>
  );
};

export default WatchPage;
