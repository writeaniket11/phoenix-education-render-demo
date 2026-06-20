"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navLinks, siteConfig } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">P</span>
          <span>
            <strong>{siteConfig.name}</strong>
            <span>Medical admission counselling</span>
          </span>
        </Link>

        <nav className={`nav ${open ? "open" : ""}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              className={pathname === link.href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-light" href="/admin/login">
            Admin
          </a>
          <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
