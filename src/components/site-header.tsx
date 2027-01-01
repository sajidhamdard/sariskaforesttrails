"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ResponsiveImage from "@/components/responsive-image";
import { resortLogo } from "@/data/assets";
import { getWhatsAppUrl, ENQUIRY_MESSAGES } from "@/lib/whatsapp";

const links = [
  { label: "About", href: "/#about" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Restaurant", href: "/#restaurant" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

const roomLinks = [
  { label: "Cottage Room", href: "/cottage-room/" },
  { label: "Suite Room", href: "/suite-room/" },
  { label: "Family Room", href: "/family-room/" },
];

export default function SiteHeader({
  solidOnLoad = false,
}: {
  solidOnLoad?: boolean;
}) {
  const [isScrolled, setIsScrolled] = useState(solidOnLoad);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRoomsOpen, setIsRoomsOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const roomsTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () =>
      setIsScrolled(solidOnLoad || window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, [solidOnLoad]);

  useEffect(() => {
    if (!isMenuOpen && !isRoomsOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isRoomsOpen) {
          setIsRoomsOpen(false);
          roomsTriggerRef.current?.focus();
        } else {
          setIsMenuOpen(false);
          menuToggleRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen, isRoomsOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsRoomsOpen(false);
  };

  const isDesktopNavigation = () =>
    window.matchMedia("(min-width: 881px)").matches;

  return (
    <header
      className={`site-header${isScrolled ? " site-header--solid" : ""}${isMenuOpen ? " site-header--menu-open" : ""}`}
    >
      <div className="site-header__inner content-width">
        <Link
          href="/"
          className="site-brand"
          aria-label="Sariska Forest Trails home"
          onClick={closeMenu}
        >
          <ResponsiveImage
            photo={resortLogo}
            alt={resortLogo.alt}
            width={700}
            height={700}
            loading="eager"
            sizes="118px"
          />
        </Link>

        <button
          ref={menuToggleRef}
          className="nav-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav
          className={`primary-navigation${isMenuOpen ? " primary-navigation--open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <ul>
            <li>
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li
              className={`nav-dropdown${isRoomsOpen ? " nav-dropdown--open" : ""}`}
              onMouseEnter={() => {
                if (isDesktopNavigation()) setIsRoomsOpen(true);
              }}
              onMouseLeave={(event) => {
                if (
                  isDesktopNavigation() &&
                  !event.currentTarget.contains(document.activeElement)
                ) {
                  setIsRoomsOpen(false);
                }
              }}
              onFocus={() => {
                if (isDesktopNavigation()) setIsRoomsOpen(true);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsRoomsOpen(false);
                }
              }}
            >
              <button
                ref={roomsTriggerRef}
                className="nav-dropdown__trigger"
                type="button"
                aria-expanded={isRoomsOpen}
                aria-controls="rooms-submenu"
                onClick={() => {
                  if (isDesktopNavigation()) {
                    setIsRoomsOpen(true);
                  } else {
                    setIsRoomsOpen((open) => !open);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setIsRoomsOpen(true);
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLAnchorElement>("#rooms-submenu a")
                        ?.focus(),
                    );
                  }
                }}
              >
                Rooms &amp; Suites <ChevronDown size={14} aria-hidden="true" />
              </button>
              <ul
                className="nav-dropdown__menu"
                id="rooms-submenu"
                aria-label="Rooms and suites"
              >
                {roomLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={closeMenu}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            className="button button--nav"
            href={getWhatsAppUrl(ENQUIRY_MESSAGES.booking)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Book Your Stay
          </a>
        </nav>
      </div>
    </header>
  );
}
