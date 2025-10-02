"use client";
import React from "react";
import type { VOD } from "@/utils/filters";

const VodCard: React.FC<{ v: VOD }> = ({ v }) => {
  return (
    <div className="border rounded-xl p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{v.title}</h3>
        <span className="text-xs border rounded px-2 py-0.5">{v.genre}</span>
      </div>
      {v.year && <p className="text-xs text-gray-500 mt-1">{v.year}</p>}
    </div>
  );
};

export default VodCard;
