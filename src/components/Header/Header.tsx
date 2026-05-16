"use client";

import { useEffect, useState } from "react";
import css from "./Header.module.css";

const navLinks = [
  { href: "#features", label: "Funkcje" },
  { href: "#pricing", label: "Cennik" },
  { href: "#waitlist", label: "Zapisz się", cta: true },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    const { style } = document.body;

    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    style.width = "100%";
    style.overflow = "hidden";

    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.width = "";
      style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;

    e.preventDefault();

    const target = document.querySelector(href);
    if (!target) return;

    const scrollToTarget = () => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (menuOpen) {
      setMenuOpen(false);
      window.setTimeout(scrollToTarget, 320);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className={css.header}>
      <div className={css.container}>
        <a href="#" className={css.logo} onClick={closeMenu}>
          Sweat<span className={css.logoPrimary}>ly</span>
        </a>

        <nav className={css.desktopNav} aria-label="Główne menu">
          <ul className={css.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={link.cta ? css.navCta : css.navLink}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={`${css.menuBtn} ${menuOpen ? css.menuBtnOpen : ""}`}
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={css.menuIcon} aria-hidden />
        </button>
      </div>

      <div
        className={`${css.mobileMenu} ${menuOpen ? css.mobileMenuOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={css.mobileBackdrop}
          aria-label="Zamknij menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        />

        <nav className={css.mobileNav} aria-label="Menu mobilne">
          <ul className={css.mobileList}>
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className={css.mobileItem}
                style={{ "--i": index } as React.CSSProperties}
              >
                <a
                  href={link.href}
                  className={link.cta ? css.mobileCta : css.mobileLink}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
