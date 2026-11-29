import { CartProvider } from "@/components/cart/CartProvider";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getSiteContent } from "@/lib/catalog";

/** Announcement bar, header, footer and the bag — everything around a shop page. */
export default async function SiteChrome({ children }: { children: React.ReactNode }) {
  const locale = (await getLocale()) as Locale;
  const { announcement } = await getSiteContent(locale);
  return (
    // Keyed by language so switching language reloads the bag's product text in that language.
    <CartProvider key={locale}>
      {announcement && (
        <div className="bg-espresso py-[9px] text-center text-[0.6875rem] leading-normal tracking-[0.08em] text-ivory">
          <p className="wrap text-balance">{announcement}</p>
        </div>
      )}
      <Header />
      <main id="content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </CartProvider>
  );
}
