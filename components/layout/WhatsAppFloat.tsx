"use client";

import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/ui/icons";
import { usePathname } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Round WhatsApp button fixed to the bottom corner (bottom-left in Dari). Opens a chat with a short greeting.
 * Hidden on the bag, which already sends the order through WhatsApp. On product pages it moves up above the
 * phone "Add to bag" bar (see `.wa-float` in globals.css).
 */
export default function WhatsAppFloat() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  if (pathname === "/bag") return null;
  return (
    <a
      href={whatsappUrl(t("whatsappGreeting"))}
      target="_blank"
      rel="noopener"
      aria-label={t("whatsapp")}
      title={t("whatsapp")}
      className="wa-float fixed end-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-espresso text-ivory ring-1 ring-gold/60 ring-offset-2 ring-offset-ivory transition-[background-color,bottom] duration-300 hover:bg-espresso-deep"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
