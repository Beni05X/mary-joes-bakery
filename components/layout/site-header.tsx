"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { announcement, navigation } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="site-header">
      <div className="announcement">
        <div className="shell announcement-inner">
          <span>{announcement.message}</span>
          <a href={announcement.href} target="_blank" rel="noopener noreferrer">{announcement.linkLabel}<ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="shell nav-inner">
        <Link href="/" className="wordmark" aria-label="Mary Joe's Bakery, ir al inicio" onClick={() => setOpen(false)}>
          <Image src="/images/bakery/logo-original.png" alt="" width={118} height={80} priority className="brand-logo" />
        </Link>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
      <AnimatePresence>
        {open && <motion.nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Navegación móvil"
          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28 }}
        >
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
