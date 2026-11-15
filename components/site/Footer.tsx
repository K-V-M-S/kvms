import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";
import { products } from "@/lib/products";
import { Year } from "./Year";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <Logo />
            <p className="measure-tight mt-6 text-[15.5px] leading-[1.7] text-muted">
              KVMSLabs builds intelligent, secure and meaningful software for
              businesses, institutions, communities and the people inside them.
            </p>
            <p className="mt-6 text-[14.5px] text-muted">
              {site.philosophy}
            </p>
          </div>

          <Reveal gap={0.1} className="grid gap-10 sm:grid-cols-3">
            <RevealItem>
            <nav aria-label="Company">
              <h2 className="text-[13.5px] text-muted">Company</h2>
              <ul className="mt-5 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="ulink text-[15px] text-paper/85 hover:text-paper">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            </RevealItem>

            <RevealItem>
            <nav aria-label="Products">
              <h2 className="text-[13.5px] text-muted">Products</h2>
              <ul className="mt-5 space-y-3">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="ulink text-[15px] text-paper/85 hover:text-paper"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            </RevealItem>

            <RevealItem>
            <div>
              <h2 className="text-[13.5px] text-muted">Contact</h2>
              <ul className="mt-5 space-y-3 text-[15px] text-paper/85">
                <li>
                  <a href={`mailto:${site.contact.email}`} className="ulink">
                    {site.contact.email}
                  </a>
                </li>
                <li>{site.contact.phone}</li>
                <li className="text-muted">{site.contact.address}</li>
              </ul>
              <ul className="mt-6 flex gap-4">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="ulink text-[14.5px] text-muted hover:text-paper">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            </RevealItem>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© <Year /> KVMSLabs. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/legal/privacy" className="ulink hover:text-paper">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className="ulink hover:text-paper">
                Terms and conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
