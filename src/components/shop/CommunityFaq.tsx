import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { communityFaq } from "@/data/community";

const linkClass = "text-primary underline underline-offset-4";
function Answer({ text }: { text: string }) {
  const terms = /So misst du dich aus|Passbügelsets|Widerrufsbelehrung|Nähbuddy|BRA TV|frage@deine-dessous\.de/g;
  return text.split(terms).map((part, index, parts) => {
    const matches = text.match(terms) ?? [];
    const term = matches[index];
    return <Fragment key={index}>{part}{index < parts.length - 1 && (
      term === "So misst du dich aus" ? <Link to="/mass-nehmen" className={linkClass}>{term}</Link> :
      term === "Passbügelsets" ? <Link to="/buegel" className={linkClass}>{term}</Link> :
      term === "Widerrufsbelehrung" ? <Link to="/widerruf" className={linkClass}>{term}</Link> :
      term === "Nähbuddy" ? <Link to="/naehbuddy" className={linkClass}>{term}</Link> :
      term === "BRA TV" ? <Link to="/bra-tv" className={linkClass}>{term}</Link> :
      <a href="mailto:frage@deine-dessous.de" className={linkClass}>{term}</a>
    )}</Fragment>;
  });
}
export function CommunityFaq() {
  return <Accordion type="single" collapsible className="mt-6">{communityFaq.map((item, index) => <AccordionItem key={item.q} value={`faq-${index}`}><AccordionTrigger className="text-left">{item.q}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed"><Answer text={item.a} /></AccordionContent></AccordionItem>)}</Accordion>;
}
