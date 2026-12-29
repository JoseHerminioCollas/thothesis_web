import Link from "next/link";

export type FooterLink = { href: string; text: string };

/** Pages linked from every page. Add each one when its page exists. */
export const footerLinks: FooterLink[] = [
  { href: "/contact", text: "Contact" },
  { href: "/privacy", text: "Privacy" },
  { href: "/terms", text: "Terms of Service" },
];

export function SiteFooter({ links = footerLinks }: { links?: FooterLink[] }) {
  return (
    <footer>
      <p>Nothing on this site is financial advice.</p>
      <p>
        This site sets no cookies and uses no analytics. It is hosted by GitHub,
        which may log visitors&apos; IP addresses.
      </p>
      {links.length > 0 && (
        <nav aria-label="Site">
          <ul>
            {links.map(({ href, text }) => (
              <li key={href}>
                <Link href={href}>{text}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </footer>
  );
}
