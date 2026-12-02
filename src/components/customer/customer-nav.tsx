import Link from "next/link";

const links = [{ href: "/profile", label: "Profile" }, { href: "/my-bookings", label: "My Bookings" }, { href: "/wishlist", label: "Wishlist" }];

export function CustomerNav({ current }: Readonly<{ current: string }>) {
  return <nav aria-label="Customer account" className="mb-6 flex flex-wrap gap-4 border-b border-border pb-4 text-sm font-semibold text-primary">
    {links.map((link) => <Link key={link.href} href={link.href} aria-current={link.href === current ? "page" : undefined}
      className={link.href === current ? "underline underline-offset-4" : "hover:underline"}>{link.label}</Link>)}
  </nav>;
}
