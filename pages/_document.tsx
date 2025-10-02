// pages/_document.tsx
import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html className="dark">  {/* 👈 default to dark */}
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
