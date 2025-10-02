"use client";
import Link from "next/link";
import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full border-b">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">IPTV</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/channels">Channels</Link>
          <Link href="/vod">VOD</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/account">Account</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
