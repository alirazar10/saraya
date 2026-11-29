import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "Orders", template: "%s · SARAYA admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-ivory">
        <div className="wrap flex h-16 items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3.5">
            <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className="h-auto w-[110px]" />
            <span className="eyebrow">Orders</span>
          </Link>
          <Link href="/" className="text-[0.85rem] underline underline-offset-4">
            View the shop
          </Link>
        </div>
      </header>
      <main id="content" className="wrap">
        {children}
      </main>
    </div>
  );
}
