"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#certificate", label: "Certificate" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
      return;
    }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    setTheme(prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <div className={styles.logoWrap}>
            <Image src="/logo.svg" alt="" width={36} height={36} />
          </div>
          <span className={styles.title}>Novice Designer</span>
        </Link>

        {/* Desktop nav (visible only on larger screens) */}
        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button aria-label="Toggle theme" onClick={toggleTheme} className={styles.themeToggle} type="button">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            className={styles.burger}
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            type="button"
          >
            <span className={styles.bar} style={{ transform: open ? "rotate(45deg) translateY(6px)" : undefined }} />
            <span className={styles.bar} style={{ opacity: open ? 0 : 1 }} />
            <span className={styles.bar} style={{ transform: open ? "rotate(-45deg) translateY(-6px)" : undefined }} />
          </button>
        </div>
      </div>

      {/* Mobile nav: render only when open to avoid duplicate items */}
      {open && (
        <nav className={styles.mobileNav} aria-hidden={!open}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}