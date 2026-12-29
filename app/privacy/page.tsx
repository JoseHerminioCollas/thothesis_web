import type { Metadata } from "next";
import { EmailLink, Operator, Updated } from "@/components/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What THOTHESIS does with personal data: no cookies, no analytics and no accounts.",
};

export default function Privacy() {
  return (
    <main>
      <h1>Privacy</h1>
      <Updated day="2026-12-29" />
      <p className="lead">
        This site sets no cookies, uses no analytics and has no accounts. We
        learn about you only if you write to us.
      </p>

      <h2>Who is responsible</h2>
      <p>
        <Operator /> For anything about your personal data, write to{" "}
        <EmailLink />.
      </p>

      <h2>When you visit</h2>
      <p>
        The site is hosted by GitHub, which may log technical details such as
        your IP address to run and protect its service. We don&apos;t receive
        those logs. See{" "}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub&apos;s privacy statement
        </a>
        .
      </p>

      <h2>When you write to us</h2>
      <p>
        We receive your email address, your message and anything you include
        in it. We use them only to read and answer your message, and don&apos;t
        sell them, use them for advertising or add you to a mailing list.
      </p>
      <p>
        Messages are forwarded by Namecheap, our domain provider, to an inbox
        at Google&apos;s Gmail. These companies, like GitHub, may process data
        in the United States and other countries.
      </p>
      <p>
        We keep messages for as long as we need them to deal with what you
        wrote about, and then delete them. You can ask us to delete yours
        sooner.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the personal data we hold about you, correct it,
        have it deleted, or object to how it is used. Write to <EmailLink />.
        Peru&apos;s personal data protection law (Law 29733) gives you these
        rights, and lets you complain to Peru&apos;s National Authority for
        Personal Data Protection. The law where you live may give you others.
      </p>

      <h2>Links to other sites</h2>
      <p>Other sites we link to have their own privacy rules.</p>

      <h2>Changes</h2>
      <p>
        We will update this page before adding anything that collects more
        data, such as analytics or accounts. The date at the top shows the
        last change.
      </p>
    </main>
  );
}
