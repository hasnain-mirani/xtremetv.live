import type { NextPage } from "next";
import Head from "next/head";
import { useMemo, useState } from "react";
import { VODS } from "@/data/channels";
import { filterVOD } from "@/utils/filters";
import VodCard from "@/components/vod/VodCard";

const VodPage: NextPage = () => {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState<string | undefined>(undefined);

  const genres = useMemo(() => Array.from(new Set(VODS.map(v => v.genre))), []);
  const list = useMemo(() => filterVOD(VODS, q, genre), [q, genre]);

  return (
    <>
      <Head><title>VOD — IPTV</title></Head>
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">On Demand</h1>
        <div className="flex gap-3 mb-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search titles…"
            className="border rounded px-3 py-2 w-full max-w-sm"
          />
          <select
            value={genre || ""}
            onChange={(e) => setGenre(e.target.value || undefined)}
            className="border rounded px-3 py-2"
          >
            <option value="">All genres</option>
            {genres.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-4">
          {list.map(v => <VodCard key={v.id} v={v} />)}
        </div>
      </main>
    </>
  );
};

export default VodPage;
