import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware replacements for next/link and next/navigation. Use these in site pages:
// <Link href="/shop"> renders /en/shop or /fa/shop for the current language.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
