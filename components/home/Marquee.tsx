"use client";

const logos = ["ESPN", "Sky", "HBO", "Netflix", "Prime", "Hulu", "FOX", "Discovery"];

export const Marquee: React.FC = () => {
  return (
    <div className="relative isolate border-y bg-background/50 py-6">
      <div className="mx-auto max-w-6xl overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((l, i) => (
            <div
              key={i}
              className="mr-10 rounded-full border px-4 py-2 text-xs text-muted-foreground"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};
