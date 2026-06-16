"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Services", href: "#services" },
  { name: "Works", href: "#works" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <nav className="flex items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-xl border border-white/50 rounded-full shadow-lg">
        {/* Logo/Skip Link */}
        <div className="flex items-center">
          <Link
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-brand-orange focus:rounded-md focus-visible:ring-2 ring-brand-orange ring-offset-2"
          >
            Skip to main content
          </Link>
          <Link
            href="/"
            className="text-xl font-bold font-display tracking-tight hover:text-brand-orange transition-colors focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2 rounded-md px-2 py-1"
            aria-label="AuraDevs Home"
          >
            AURA
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[var(--color-brand-orange)] focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2 rounded-md px-2 py-1 ${
                  isActive ? "text-[var(--color-brand-orange)]" : "text-neutral-600"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="#schedule"
            className="hidden md:inline-flex px-5 py-2 text-sm font-medium bg-[var(--color-brand-orange)] text-white rounded-full hover:bg-[var(--color-brand-orange-light)] hover:scale-[1.03] transition-all focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2"
          >
            Schedule a call
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-600 hover:text-brand-orange focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2 rounded-full"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full mt-2 bg-white/90 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg p-4 flex flex-col gap-4 md:hidden"
          >
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium px-4 py-2 rounded-md transition-colors hover:bg-neutral-50 hover:text-[var(--color-brand-orange)] focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2 ${
                    isActive ? "text-[var(--color-brand-orange)] bg-orange-50/50" : "text-neutral-600"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="#schedule"
              className="mt-2 text-center w-full px-5 py-3 text-sm font-medium bg-[var(--color-brand-orange)] text-white rounded-full hover:bg-[var(--color-brand-orange-light)] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 ring-brand-orange ring-offset-2"
              onClick={() => setIsOpen(false)}
            >
              Schedule a call
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
