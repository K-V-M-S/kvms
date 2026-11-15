"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet when the route changes (adjust state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      <div
        className={`pointer-events-auto transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled
            ? "border-b border-line/80 bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden shrink-0 lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] transition-colors duration-300 ${
                        active ? "text-paper" : "text-muted hover:text-paper"
                      }`}
                    >
                      <span
                        className={`h-[5px] w-[5px] rounded-full transition-all duration-300 ${
                          active
                            ? "bg-blue"
                            : "bg-line group-hover:bg-blue-soft"
                        }`}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden whitespace-nowrap rounded-full bg-paper px-5 py-2.5 text-[14px] font-medium text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_12px_40px_-12px_rgba(238,242,251,.6)] lg:inline-flex"
            >
              <span className="xl:hidden">Let&rsquo;s build together</span>
              <span className="hidden xl:inline">Let&rsquo;s build something together</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`pointer-events-auto fixed inset-0 top-[72px] origin-top bg-ink/97 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex h-full flex-col pt-10">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-line/60">
                <Link
                  href={item.href}
                  className="block py-5 font-display text-[32px] font-light tracking-[-0.03em] text-paper"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-paper px-6 py-4 font-medium text-ink"
          >
            Let&rsquo;s build something together
          </Link>
        </nav>
      </div>
    </header>
  );
}
