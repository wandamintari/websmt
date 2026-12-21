"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  { label: "Beranda", href: "/" },
  { label: "Layanan Kami", href: "/layanan" },
  { label: "Galeri Armada", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar({ logo }: { logo: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      {/* Navbar utama */}
      <div className="bg-white shadow-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center"
          >
            {logo ? (
              <Image
                src="/logoSMT.png"
                alt="PT. Sukses Maju Transport"
                width={200}
                height={100}
                priority
                className="h-16 w-auto max-w-44 object-contain"
              />
            ) : (
              <span className="rounded-lg bg-brand-950 px-4 py-2 text-2xl font-black italic text-white">
                SMT<span className="text-accent">.</span>
              </span>
            )}
          </Link>

          {/* Menu desktop */}
          <ul className="hidden items-center gap-8 md:flex">
            {menu.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative inline-block py-1 text-sm font-medium text-brand-950"
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-brand-600 transition-transform duration-300 group-hover:scale-x-100 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/kontak"
            className="hidden text-sm font-semibold text-brand-700 transition hover:text-brand-800 md:block"
          >
            Hubungi Kami
          </Link>

          {/* Hamburger mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="text-brand-950 md:hidden"
            aria-expanded={open}
            aria-label="Menu navigasi"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Menu mobile */}
        {open && (
          <ul className="space-y-2 border-t border-brand-100 bg-white px-4 py-4 md:hidden">
            {menu.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`inline-block border-b py-1 text-brand-950 ${
                      active ? "border-brand-600" : "border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </header>
  );
}
