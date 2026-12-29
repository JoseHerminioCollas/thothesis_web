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
      <p>
        © 2026 Goatstone · Design and development by{" "}
        <a href="https://goatstone.com">Goatstone</a>
      </p>
    </footer>
  );
}
