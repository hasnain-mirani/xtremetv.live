// components/home/ReviewsBlock.tsx
"use client";
import ReviewsMarquee from "@/components/home/ReviewsMarquee";

export default function ReviewsBlock() {
  return (
    <ReviewsMarquee
      // optional: override with your own list
      // reviews={[
      //   { id: "1", name: "Ali Raza", role: "Subscriber", quote: "Crystal clear streams, easy setup." },
      //   ...
      // ]}
      duration={32}          // speed
      direction="left"       // "left" | "right"
      pauseOnHover={true}    // pause when hovered
      gradient={true}        // edge fades
      className="bg-background/40"
    />
  );
}
