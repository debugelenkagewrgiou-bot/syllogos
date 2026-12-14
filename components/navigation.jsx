
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Αρχική", href: "/" },
  { label: "Ο Σύλλογος", href: "/syllogos" },
  { label: "Τμήματα", href: "/tmimata" },
  { label: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] w-full px-3 pt-3 md:px-6">
      <nav className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#C7A15A]/30 bg-[#123C56]/95 shadow-[0_12px_40px_rgba(18,60,86,0.22)] backdrop-blur-xl">

        {/* Διακοσμητικό χρυσό φως */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(199,161,90,0.13),transparent_60%)]" />

        <div className="relative flex min-h-[76px] items-center justify-between px-5 md:px-8">

          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7A15A]/70 bg-[#F8F5EC]/10 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#C7A15A]/20">
              <span className="text-xl font-bold text-[#C7A15A]">
                Ψ
              </span>
            </div>

            <div className="leading-tight">
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#C7A15A]">
                Ένωση Κρητών Κορινθίας
              </span>
              <span className="mt-1 block text-base font-semibold tracking-wide text-[#F8F5EC] md:text-lg">
                «Ο Ψηλορείτης»
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${
                    active
                      ? "text-[#C7A15A]"
                      : "text-[#F8F5EC]/80 hover:text-[#C7A15A]"
                  }`}
                >
                  <span className="relative z-10">
                    {link.label}
                  </span>

                  {/* Animated underline */}
                  <span
                    className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#C7A15A] transition-all duration-300 ${
                      active
                        ? "w-7"
                        : "w-0 group-hover:w-7"
                    }`}
                  />

                  {/* Active background */}
                  <span
                    className={`absolute inset-0 rounded-xl bg-[#C7A15A]/10 transition-opacity duration-300 ${
                      active
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            aria-expanded={menuOpen}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#C7A15A]/30 text-[#C7A15A] transition-all duration-300 hover:bg-[#C7A15A]/10 md:hidden"
          >
            <span className="sr-only">Μενού</span>
            <div className="flex w-5 flex-col gap-[5px]">
              <span
                className={`h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`grid transition-all duration-500 ease-in-out md:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-1 border-t border-[#C7A15A]/20 px-4 py-4">
              {links.map((link, index) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen
                        ? `${index * 70}ms`
                        : "0ms",
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      active
                        ? "translate-x-1 bg-[#C7A15A]/10 text-[#C7A15A]"
                        : "text-[#F8F5EC]/80 hover:translate-x-1 hover:bg-white/5 hover:text-[#C7A15A]"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`text-xs text-[#C7A15A] transition-opacity ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      ✦
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
