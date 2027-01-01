import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="wrap grid grid-cols-1 items-start gap-14 pb-24 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.4fr)]">
      <h2 className="reveal">{title}</h2>
      <Accordion multiple hiddenUntilFound defaultValue={[items[0].q]}>
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={item.q} className={`reveal rv-d${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>
              <p>{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
