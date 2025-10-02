"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "./FaqItems";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {items.map((it, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.04 * idx, ease: EASE }}
        >
          <Card className="rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <AccordionItem value={`faq-${idx}`} className="border-0 px-2">
              <AccordionTrigger className="text-left px-4 py-4 text-[15px] sm:text-base">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-5 pt-0 text-sm text-muted-foreground">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          </Card>
        </motion.div>
      ))}
    </Accordion>
  );
}
