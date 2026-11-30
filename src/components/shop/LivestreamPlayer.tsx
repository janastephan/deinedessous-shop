import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function LivestreamPlayer({ embedUrl }: { embedUrl: string | null }) {
  const [consented, setConsented] = useState(false);
  const safeUrl = embedUrl?.startsWith("https://www.youtube-nocookie.com/embed/") ? embedUrl : null;
  return <div className="overflow-hidden rounded-lg border border-border bg-secondary text-foreground">
    <div className="flex min-h-80 items-center justify-center bg-secondary p-6 sm:aspect-video sm:min-h-0">
      {consented && safeUrl ? <iframe className="h-full w-full" src={safeUrl} title="Livestream auf YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <div className="max-w-xl text-center"><h2 className="text-3xl">Livestream auf YouTube</h2><p className="mt-8 text-sm leading-relaxed text-muted-foreground">Wenn wir gerade live sind, siehst du den Stream hier. Sonst zeigt dir YouTube den nächsten geplanten Livestream.</p><p className="mt-3 text-xs text-muted-foreground">Beim Laden werden Daten an YouTube übertragen. Mehr dazu in der <Link to="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</Link>.</p><Button onClick={() => setConsented(true)} className="mt-8 h-auto min-h-10 whitespace-normal rounded-full">LIVESTREAM LADEN</Button>{consented && <p className="mt-3 text-sm text-muted-foreground" role="status">Der YouTube-Livestream ist noch nicht hinterlegt. Es wurden keine Daten an YouTube übertragen.</p>}</div>}
    </div>
  </div>;
}
