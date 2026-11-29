import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Navbar() {
  return (
    <header className="mx-auto flex w-[min(100%-2rem,44rem)] items-center justify-end py-6 font-mono text-xs text-ink-muted sm:w-[min(100%-3rem,44rem)]">
      <nav aria-label="Primary" className="flex gap-5">
        {siteConfig.navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="py-2 focus-visible:outline focus-visible:outline-offset-4">
            [ {link.label} ]
          </Link>
        ))}
      </nav>
    </header>
  );
}
