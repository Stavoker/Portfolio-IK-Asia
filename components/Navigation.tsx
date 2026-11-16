"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Navigation.module.css";

const links = [
  { href: "/#top", id: "top", label: "Index" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#process", id: "process", label: "Process" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Navigation() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.set(id, entry.intersectionRect.height);
          } else {
            visible.delete(id);
          }
        }

        const current = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
        if (current) setActive(current[0]);
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.15, 0.4],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.bar}>
      <Link className={styles.brand} href="/#top" onClick={() => setOpen(false)}>
        UI/UX
      </Link>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      <nav
        id="site-nav"
        className={open ? styles.navOpen : styles.nav}
        aria-label="Sections"
      >
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            data-active={active === link.id}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
