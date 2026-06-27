"use client";

import { useState } from "react";
import Image from "next/image";
import { useTheme } from "@/components/ThemeProvider";
import { NAV_ITEMS } from "@/lib/constants";
import styles from "./Navbar.module.css";

const ICON_MAP = {
  home:   "/utils/icons/home.png",
  image:  "/utils/icons/gallery.png",
  video:  "/utils/icons/video-camera.png",
  edit:   "/utils/icons/magic-wand.png",
  assets: "/utils/icons/folder.png",
};

const ACTION_ICONS = {
  gallery:    "/utils/icons/gallery.png",
  headphones: "/utils/icons/headphones.png",
  moon:       "/utils/icons/moon.png",
  sun:        "/utils/icons/sun.png",
};

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <a href="#" className={styles.logo} aria-label="Fomi home">
            <Image
              src="/utils/logo/fomi-logo.png"
              alt="Fomi"
              width={32}
              height={32}
              className={styles.logoImg}
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className={styles.nav} aria-label="Main navigation">
            <div className={styles.progressWrap}>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} />
              </div>
            </div>
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => {
                const iconPath = ICON_MAP[item.id];
                if (!iconPath) return null;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`${styles.navLink} ${item.active ? styles.navLinkActive : ""}`}
                      aria-label={item.label}
                      aria-current={item.active ? "page" : undefined}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={iconPath}
                        alt=""
                        className={styles.navIcon}
                        width={20}
                        height={20}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop actions */}
          <div className={styles.actions}>
            <a href="#" className={styles.actionLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ACTION_ICONS.gallery} alt="" className={styles.actionIcon} width={18} height={18} />
              <span>Gallery</span>
            </a>
            <a href="#" className={styles.actionLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ACTION_ICONS.headphones} alt="" className={styles.actionIcon} width={18} height={18} />
              <span>Support</span>
            </a>
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={theme === "light" ? ACTION_ICONS.moon : ACTION_ICONS.sun}
                alt=""
                className={styles.themeIcon}
                width={18}
                height={18}
              />
            </button>
            <button type="button" className={styles.avatar} aria-label="User profile">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&q=80"
                alt=""
                width={36}
                height={36}
                className={styles.avatarImg}
              />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className={`${styles.hamburger} ${mobileMenuOpen ? styles.hamburgerActive : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenuBackdrop} onClick={closeMobileMenu} aria-hidden="true" />
      )}

      <nav
        className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuOpen : ""}`}
        aria-label="Mobile navigation"
      >
        <div className={styles.mobileMenuContent}>
          {/* Progress bar in mobile menu */}
          <div className={styles.mobileProgressWrap}>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} />
            </div>
          </div>

          {/* Mobile nav items */}
          <ul className={styles.mobileNavList}>
            {NAV_ITEMS.map((item) => {
              const iconPath = ICON_MAP[item.id];
              if (!iconPath) return null;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`${styles.mobileNavLink} ${item.active ? styles.mobileNavLinkActive : ""}`}
                    aria-label={item.label}
                    aria-current={item.active ? "page" : undefined}
                    onClick={closeMobileMenu}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={iconPath}
                      alt=""
                      className={styles.navIcon}
                      width={20}
                      height={20}
                    />
                    <span className={styles.mobileNavLabel}>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile action items */}
          <div className={styles.mobileActions}>
            <a href="#" className={styles.mobileActionLink} onClick={closeMobileMenu}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ACTION_ICONS.gallery} alt="" className={styles.actionIcon} width={18} height={18} />
              <span>Gallery</span>
            </a>
            <a href="#" className={styles.mobileActionLink} onClick={closeMobileMenu}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ACTION_ICONS.headphones} alt="" className={styles.actionIcon} width={18} height={18} />
              <span>Support</span>
            </a>
            <button
              type="button"
              className={styles.mobileThemeToggle}
              onClick={() => {
                toggleTheme();
                closeMobileMenu();
              }}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={theme === "light" ? ACTION_ICONS.moon : ACTION_ICONS.sun}
                alt=""
                className={styles.themeIcon}
                width={18}
                height={18}
              />
              <span>{theme === "light" ? "Dark" : "Light"}</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}