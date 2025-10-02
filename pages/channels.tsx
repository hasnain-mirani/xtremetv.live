import type { NextPage } from "next";
import Head from "next/head";
import { useMemo, useState } from "react";
import { CHANNELS } from "@/data/channels";
import { filterChannels } from "@/utils/filters";
import ChannelCard from "@/components/channels/ChannelCard";

const ChannelsPage: NextPage = () => {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string | undefined>(undefined);

  const cats = useMemo(() => Array.from(new Set(CHANNELS.map(c => c.category))), []);
  const list = useMemo(() => filterChannels(CHANNELS, q, category), [q, category]);

  return (
    <>
      <Head><title>Channels — IPTV</title></Head>
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Channels</h1>
        <div className="flex gap-3 mb-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search channels…"
            className="border rounded px-3 py-2 w-full max-w-sm"
          />
          <select
            value={category || ""}
            onChange={(e) => setCategory(e.target.value || undefined)}
            className="border rounded px-3 py-2"
          >
            <option value="">All categories</option>
            {cats.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-4">
          {list.map(c => <ChannelCard key={c.id} c={c} />)}
        </div>
      </main>
    </>
  );
};

export default ChannelsPage;
