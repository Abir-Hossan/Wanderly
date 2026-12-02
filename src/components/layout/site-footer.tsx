import { Compass, Mail, Phone } from "lucide-react";
import Link from "next/link";

export type FooterLink = { label: string; href?: string };

type FooterProps = {
  quickLinks: readonly FooterLink[];
  popularDestinations: readonly FooterLink[];
  contact?: readonly FooterLink[];
  social?: readonly FooterLink[];
  legal?: readonly FooterLink[];
  copyrightYear?: number;
};

function FooterItem({ label, href }: FooterLink) {
  return href ? <Link href={href} className="inline-flex min-h-11 items-center [overflow-wrap:anywhere] hover:underline lg:min-h-8">{label}</Link> : <span>{label}</span>;
}

function FooterLinks({ title, links }: Readonly<{ title: string; links: readonly FooterLink[] }>) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold">{title}</h2>
      <ul className="mt-4 grid text-sm text-white/85">
        {links.map((link) => <li key={link.label}><FooterItem {...link} /></li>)}
      </ul>
    </div>
  );
}

export function SiteFooter({ quickLinks, popularDestinations, contact, social, legal, copyrightYear }: Readonly<FooterProps>) {
  return (
    <footer id="contact" className="on-dark scroll-mt-6 bg-primary text-white">
      <div className="page-container py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.35fr)] lg:gap-8 xl:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
              <Compass aria-hidden="true" className="size-5 text-secondary" />
              Wanderly
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/85">
              An editorial travel platform helping curious travelers discover destinations, compare curated packages, and plan effortless journeys.
            </p>
          </div>
          <FooterLinks title="Quick Links" links={quickLinks} />
          <FooterLinks title="Popular Destinations" links={popularDestinations} />
          {(contact || social) && (
            <div className="col-span-2 lg:col-span-1">
              <h2 className="font-sans text-sm font-semibold">Contact</h2>
              {contact && (
                <ul className="mt-4 grid gap-2 text-sm text-white/85">
                  {contact.map((link) => {
                    const Icon = link.href?.startsWith("tel:") ? Phone : Mail;
                    return (
                      <li key={link.label} className="flex items-center gap-2">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-secondary" />
                        <FooterItem {...link} />
                      </li>
                    );
                  })}
                </ul>
              )}
              {social && (
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/85">
                  {social.map((link) => <FooterItem key={link.label} {...link} />)}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white/85">
          <p>&copy; {copyrightYear ?? new Date().getUTCFullYear()} Wanderly Travel Co. All rights reserved.</p>
          {legal && (
            <nav aria-label="Legal" className="flex flex-wrap gap-5">
              {legal.map((link) => <FooterItem key={link.label} {...link} />)}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
