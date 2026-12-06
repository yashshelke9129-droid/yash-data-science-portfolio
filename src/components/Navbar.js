"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Certificates", href: "/certificates" },
  { name: "Resume", href: "/resume" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setIsOpen(false), [pathname]);

  const isActive = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link href="/" className="brand-mark" aria-label="Yash Shelke home">
          <span className="brand-symbol">YS</span>
          <span className="brand-name">YASH SHELKE<span className="brand-dot">.</span></span>
        </Link>

        <div className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={"nav-link" + (isActive(link.href) ? " active" : "")}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-social" href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub</a>
          <Link href="/contact" className="nav-contact">Contact <span aria-hidden="true">↗</span></Link>
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <span /><span />
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mobile-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={"mobile-nav-link" + (isActive(link.href) ? " active" : "")}
            >
              {link.name}<span aria-hidden="true">↗</span>
            </Link>
          ))}
          <Link href="/contact" className="mobile-nav-contact">Contact me <span>↗</span></Link>
        </div>
      )}
    </header>
  );
}
