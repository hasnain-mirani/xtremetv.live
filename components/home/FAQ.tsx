import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ: React.FC = () => {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 pt-6">
      <h3 className="mb-4 text-center text-2xl font-semibold">FAQs</h3>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Do you offer a free trial?</AccordionTrigger>
          <AccordionContent>
            Yes, a 7-day free trial is available on all plans. Cancel anytime during the trial to avoid charges.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Which devices are supported?</AccordionTrigger>
          <AccordionContent>
            Web app, Android TV, Fire TV, iOS, macOS and most M3U players. Smart TVs via browser or player apps.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Is my payment secure?</AccordionTrigger>
          <AccordionContent>
            Yes — we use secure payment providers and never store card details on our servers.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
};
