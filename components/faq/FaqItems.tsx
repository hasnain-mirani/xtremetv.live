// Paraphrased FAQ derived from xtreamiptv.tv/iptv-faq (topics preserved)
export type FaqItem = { q: string; a: string };

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What is Xtream Codes / Xtream IPTV and how do I sign in?",
    a: "Use any IPTV player that supports the Xtream Codes API. Enter the server URL, username, and password provided in your subscription email to log in and start streaming.",
  },
  {
    q: "Do I need a VPN to use IPTV?",
    a: "A VPN isn’t required, but many customers use one for privacy, to avoid possible throttling, and to access content while traveling.",
  },
  {
    q: "Which devices and apps are compatible?",
    a: "Popular options include IPTV Smarters Pro, TiviMate, Smart IPTV, GSE Smart IPTV, Perfect Player, and VLC. You can use phones, tablets, smart TVs, Fire TV/Stick, Android TV boxes, MAG, Enigma2, and more.",
  },
  {
    q: "Can I use IPTV on a smart TV?",
    a: "Yes. Install a compatible player (e.g., Smart IPTV, IPTV Smarters, TiviMate) on your TV, then sign in with your Xtream Codes credentials.",
  },
  {
    q: "Can I watch on mobile devices?",
    a: "Yes. Android and iOS devices work with many players (e.g., IPTV Smarters Pro, TiviMate, GSE).",
  },
  {
    q: "How do I renew or upgrade my subscription?",
    a: "Renew or upgrade from your provider’s website/account portal. Choose a new plan and complete payment; your service updates automatically.",
  },
  {
    q: "What should I try if streams aren’t working?",
    a: "Restart the app/device, confirm internet is stable, switch to a different player if needed, or reinstall. If issues persist, contact support with your account details.",
  },
  {
    q: "Is it safe to use unlicensed/unauthorized IPTV sources?",
    a: "Using unlicensed services can carry legal and security risks, plus frequent disruptions. Choose reputable, licensed providers for reliability.",
  },
  {
    q: "How many devices can I use at the same time?",
    a: "Streams are limited by your plan’s concurrent connections. One subscription usually means one simultaneous stream unless you purchase extra connections.",
  },
  {
    q: "Can I request a movie or series that isn’t available?",
    a: "Yes—send the title to support. If rights and availability allow, it may be added.",
  },
];
