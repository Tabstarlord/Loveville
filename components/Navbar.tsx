"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";

const navLinks = [
  { href: "#tickets", label: "Tickets" },
  { href: "#vendors", label: "Vendors" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact Us" },
  { href: "#faq", label: "FAQ" },
];

const socialLinks = [
  {
    href: "#facebook",
    label: "Facebook",
    icon: (
      <Image src="/image/Fb-Logo.svg" alt="" width={32} height={32} />
    ),
  },
  {
    href: "#instagram",
    label: "Instagram",
    icon: (
      <Image src="/image/Instagram-Logo.svg" alt="" width={32} height={32} />
    ),
  },
  {
    href: "#tiktok",
    label: "TikTok",
    icon: (
      <Image src="/image/Tiktok-Logo.svg" alt="" width={32} height={32} />
    ),
  },
  {
    href: "#x",
    label: "X",
    icon: (
      <Image src="/image/Twitter-Logo.svg" alt="" width={32} height={32} />
    ),
  },
];

function SocialIcon({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white text-[#ff6600] transition-transform duration-200 hover:scale-105"
    >
      {icon}
    </Link>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <section className="bg-[#ff6600] text-white">
        <nav className="mx-auto px-[5.5vw] py-5 md:p-4">
          <div className="flex items-start justify-between md:items-center">
            <div className="flex items-start gap-5 md:items-center">
              <Link href="/" aria-label="Love Ville home" className="shrink-0">
                <Image
                  src="/image/Logo.svg"
                  alt="Love Ville"
                  width={46}
                  height={40}
                  priority
                  className="h-auto w-[46.96px] md:w-[60px]"
                />
              </Link>

              <div className="hidden items-center text-[16px] leading-none font-medium [font-family:var(--font-geist-sans)]  md:flex">
                {navLinks.map((link, index) => (
                  <div key={link.label} className="flex items-center">
                    <Link
                      href={link.href}
                      className="transition-opacity duration-200 hover:opacity-75"
                    >
                      {link.label}
                    </Link>
                    {index < navLinks.length - 1 ? (
                      <span className="mx-5 text-[17px] leading-none">
                        &bull;
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden items-center gap-5 md:flex">
              {socialLinks.map((link) => (
                <SocialIcon key={link.label} {...link} />
              ))}
            </div>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen ? "true" : "false"}
              aria-controls="mobile-nav-menu"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="shrink-0 md:hidden"
            >
              <Image
                src="/image/Hamburger.svg"
                alt=""
                width={24}
                height={24}
                className={`h-auto w-[24px] transition-transform duration-200 ${
                  isMobileMenuOpen ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </section>

      <div
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden={!isMobileMenuOpen}
      />

      <aside
        id="mobile-nav-menu"
        className={`fixed top-20 right-0 z-50 flex h-screen flex-col bg-[#ff6600] px-8 py-8 text-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="-mx-8 flex flex-col text-md leading-none">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-white/70 px-8 py-5 transition-opacity duration-200 hover:opacity-75"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
