import { createFileRoute, Link } from "@tanstack/react-router";
import { CommunityFaq } from "@/components/shop/CommunityFaq";
import { Button } from "@/components/ui/button";
const DESCRIPTION = "Die wichtigsten Antworten auf einen Blick. Für alles andere ist unser Nähbuddy da.";
export const Route = createFileRoute("/faq")({ head: () => ({ meta: [
  { title: "Häufige Fragen | Deine Dessous" }, { name: "description", content: DESCRIPTION },
  { property: "og:title", content: "Häufige Fragen | Deine Dessous" }, { property: "og:description", content: DESCRIPTION },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
] }), component: FaqPage });
function FaqPage() {
  return <div><section className="mx-auto max-w-3xl px-4 py-14 lg:px-8"><p className="eyebrow">FAQ</p><h1 className="mt-2 text-5xl lg:text-6xl">Häufige Fragen</h1><p className="mt-5 text-muted-foreground">Die wichtigsten Antworten auf einen Blick. Für alles andere ist unser Nähbuddy da.</p><CommunityFaq /></section><section className="bg-blush/50 py-14"><div className="mx-auto max-w-3xl px-4 lg:px-8"><h2 className="text-4xl">Du hast weitere Fragen?</h2><p className="mt-4 text-muted-foreground">Dann frag Buddy, deinen besten BH-Nähfreund.</p><Button asChild size="lg" className="mt-6 h-12 rounded-full"><Link to="/naehbuddy">ZUM NÄHBUDDY</Link></Button></div></section></div>;
}
