"use client";
import Link from "next/link";
import React from "react";
import type { Channel } from "@/utils/filters";

const ChannelCard: React.FC<{ c: Channel }> = ({ c }) => {
  return (
    <Link href={`/watch/${c.id}`} className="border rounded-xl p-4 hover:shadow-sm transition">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{c.name}</h3>
        {c.hd && <span className="text-xs border rounded px-2 py-0.5">HD</span>}
      </div>
      <p className="text-xs text-gray-500 mt-1">{c.category}</p>
    </Link>
  );
};

export default ChannelCard;
