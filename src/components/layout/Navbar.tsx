"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { Menu, X, Sparkles } from "lucide-react";

// Soft feather/leaf SVG icon for the RUANG wordmark
function RuangIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M11 2C11 2 5 6 5 12C5 15.866 7.686 19 11 19C14.314 19 17 15.866 17 12C17 6 11 2 11 2Z"
        fill="#A8BCA1"
        opacity="0.65"
      />
      <path
        d="M11 2C11 2 5 6 5 12C5 15.866 7.686 19 11 19"
        stroke="#4A84B0"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M11 19V10"
        stroke="#5B7B64"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSignedIn } = useUser();
  const pathname = usePathname();

  const navLinks = [
    { href: "/stories", label: "Cerita", isAI: false },
    { href: "/journal", label: "Jurnal", isAI: false },
    { href: "/reflection", label: "Lumi AI", isAI: true },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(250, 247, 242, 0.90)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid #E4DFD6",
        boxShadow: "0 2px 16px rgba(36, 48, 63, 0.03)",
      }}
    >
      <div className="container mx-auto px-5 md:px-6 h-[68px] flex items-center justify-between max-w-[1200px]">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group rounded-full focus-visible:outline-2 focus-visible:outline-[#4A84B0] focus-visible:outline-offset-4"
          aria-label="RUANG — Beranda"
        >
          <div className="group-hover:scale-105 transition-transform duration-200">
            <RuangIcon />
          </div>
          <span
            className="font-heading font-semibold text-xl"
            style={{ color: "#24303F", letterSpacing: "0.08em" }}
          >
            RUANG
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Navigasi utama">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            if (link.isAI) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#4A84B0] focus-visible:outline-offset-2"
                  style={{
                    background: active ? "#4A84B0" : "#E6F1FA",
                    color: active ? "#FFFFFF" : "#2D5F86",
                    border: active ? "1px solid #4A84B0" : "1px solid #C6DDF0",
                    boxShadow: active
                      ? "0 4px 12px rgba(74, 132, 176, 0.28)"
                      : "none",
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{link.label}</span>
                  <span
                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none"
                    style={{
                      background: active
                        ? "rgba(255,255,255,0.22)"
                        : "rgba(74,132,176,0.14)",
                      color: active ? "#FFFFFF" : "#2D5F86",
                    }}
                  >
                    Baru
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200 hover:bg-[#EFEAE1] focus-visible:outline-2 focus-visible:outline-[#4A84B0] focus-visible:outline-offset-2"
                style={{
                  color: active ? "#24303F" : "#526171",
                  background: active ? "#EFEAE1" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {isSignedIn ? (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 ring-2 ring-[#E4DFD6]",
                },
              }}
            />
          ) : (
            <SignInButton mode="modal">
              <button
                id="navbar-signin-btn"
                className="text-sm font-medium px-5 py-2 rounded-full transition-all duration-200 cursor-pointer hover:bg-[#EFEAE1] focus-visible:outline-2 focus-visible:outline-[#4A84B0] focus-visible:outline-offset-2"
                style={{
                  background: "#FFFDFA",
                  color: "#24303F",
                  border: "1px solid #DDD6CA",
                  boxShadow: "0 2px 8px rgba(36, 48, 63, 0.04)",
                }}
              >
                Masuk
              </button>
            </SignInButton>
          )}

          {/* Mobile menu button */}
          <button
            id="navbar-mobile-toggle"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer hover:bg-[#EFEAE1] focus-visible:outline-2 focus-visible:outline-[#4A84B0]"
            style={{ color: "#334155" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{
            background: "#FAF7F2",
            borderColor: "#E4DFD6",
          }}
        >
          <nav className="container mx-auto px-5 py-4 flex flex-col gap-2" aria-label="Navigasi seluler">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between text-base font-medium px-4 py-3 rounded-2xl transition-colors"
                  style={{
                    color: active ? "#24303F" : "#526171",
                    background: link.isAI
                      ? "#E6F1FA"
                      : active
                        ? "#EFEAE1"
                        : "transparent",
                    border: link.isAI ? "1px solid #C6DDF0" : "1px solid transparent",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    {link.isAI && (
                      <Sparkles className="w-4 h-4" style={{ color: "#346890" }} aria-hidden="true" />
                    )}
                    {link.label}
                  </span>
                  {link.isAI && (
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(74,132,176,0.16)", color: "#2D5F86" }}
                    >
                      AI Chat
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
