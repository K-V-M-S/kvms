"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { ScrollProgress } from "@animate-ui/react/primitives/scroll-progress";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";
import { duration, ease, spring } from "@/lib/motion";

/* Declared once at module scope: creating it during render would remount the
   link on every pass. */
const MotionLink = motion.create(Link);

/* The active item is one highlight that travels between links (a shared layout
 * animation), not a class toggle on each one. The bar under the header reports
 * reading progress. */

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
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

  const marker = hovered ?? nav.find((n) => pathname.startsWith(n.href))?.href;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      <motion.div
        className="pointer-events-auto relative"
        animate={{
          backgroundColor: scrolled ? "rgba(4,6,14,0.72)" : "rgba(4,6,14,0)",
          backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
        }}
        transition={{ duration: duration.base, ease: ease.out }}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden shrink-0 lg:block"
            onMouseLeave={() => setHovered(null)}
          >
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => {
                const active = pathname.startsWith(item.href);
                const lit = marker === item.href;
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      className={`group relative flex items-center whitespace-nowrap px-3.5 py-2 text-[14px] transition-colors duration-300 ${
                        active || lit ? "text-paper" : "text-muted"
                      }`}
                    >
                      {/* One marker travels between the items. It used to take
                          the accent of whichever page it was over, so the nav
                          changed colour five times as the pointer crossed it.
                          It is a surface step with a hairline now, and the
                          accent is kept for the tick that says where you are. */}
                      {lit && (
                        <motion.span
                          layoutId="nav-marker"
                          className="absolute inset-0 -z-10 rounded-[4px] border border-line-strong bg-ink-3"
                          transition={spring.soft}
                        />
                      )}
                      {/* The current page keeps a tick under it even when the
                          marker has travelled elsewhere. */}
                      {active && (
                        <motion.span
                          layoutId="nav-current"
                          aria-hidden
                          className="absolute inset-x-3.5 -bottom-px h-px bg-accent"
                          transition={spring.soft}
                        />
                      )}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* The press lives on the link itself. It used to sit on a
                wrapping div, and Motion makes anything carrying `whileTap`
                keyboard-operable by giving it `tabindex="0"` -- correct for a
                div that is really a control, wrong here, where the control was
                the link inside it. A keyboard user got a dead stop that
                showed no focus ring and did nothing on Enter, then had to
                press Tab again to reach the actual CTA. On the link, the
                press also answers Enter, which the wrapper never did. */}
            <Magnetic strength={0.3} range={90} onlyOnHover disableOnTouch>
              <MotionLink
                href="/contact"
                whileTap={{ scale: 0.96 }}
                transition={spring.snappy}
                className="hidden whitespace-nowrap rounded-full bg-paper px-5 py-2.5 text-[14px] font-medium text-ink transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgba(238,242,251,.6)] lg:inline-flex"
              >
                <span className="xl:hidden">Let&rsquo;s build together</span>
                <span className="hidden xl:inline">Let&rsquo;s build something together</span>
              </MotionLink>
            </Magnetic>

            <motion.button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              whileTap={{ scale: 0.92 }}
              transition={spring.snappy}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: duration.quick, ease: ease.out }}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* reading progress */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px origin-left"
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: duration.base }}
        >
          <div className="absolute inset-0 bg-line/70" />
          <ScrollProgress
            mode="scaleX"
            className="absolute inset-0 origin-left bg-accent"
          />
        </motion.div>
      </motion.div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="pointer-events-auto fixed inset-0 top-[72px] bg-ink/97 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.quick, ease: ease.out }}
          >
            <motion.nav
              aria-label="Mobile"
              className="shell flex h-full flex-col pt-10"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } },
              }}
              initial="hidden"
              animate="show"
            >
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <motion.li
                    key={item.href}
                    className="overflow-hidden border-b border-line/60"
                    variants={{
                      hidden: { opacity: 0, y: 28 },
                      show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
                    }}
                  >
                    <Link
                      href={item.href}
                      className="block py-5 font-display text-[32px] font-light tracking-[-0.03em] text-paper"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
                }}
              >
                <Link
                  href="/contact"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-paper px-6 py-4 font-medium text-ink"
                >
                  Let&rsquo;s build something together
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
