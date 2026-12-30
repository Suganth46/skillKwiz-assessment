"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    `py-2 text-base transition-colors hover:text-[#9b2c4a] ${
      pathname === href ? "text-[#9b2c4a] font-semibold" : "text-[#333333]"
    }`;

  return (
    <header className="fixed top-0 left-0 z-50 w-full h-20 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link href="/" onClick={() => setIsMenuOpen(false)}>
          <Image
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={451}
            height={117}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-[#00418d]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-center gap-2 py-4 bg-white shadow-lg">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(l.href)}
              onClick={() => setIsMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
