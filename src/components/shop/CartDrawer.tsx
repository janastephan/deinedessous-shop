import { useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useShopifyCart } from "@/lib/shopify-cart";
import { ShopifyCartContents } from "./ShopifyCartContents";
export function CartDrawer() {
  const { open, setOpen, syncCart } = useShopifyCart();
  useEffect(() => { if (open) void syncCart(); }, [open, syncCart]);
  return <Sheet open={open} onOpenChange={setOpen}><SheetContent className="flex w-full flex-col sm:max-w-md"><SheetHeader><SheetTitle className="font-display text-2xl">Dein Warenkorb</SheetTitle><SheetDescription>Deine Auswahl</SheetDescription></SheetHeader><div className="flex-1 overflow-y-auto"><ShopifyCartContents /></div></SheetContent></Sheet>;
}
