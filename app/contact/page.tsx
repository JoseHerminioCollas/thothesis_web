import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink, Operator } from "@/components/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to contact THOTHESIS, and who runs the site.",
};

export default function Contact() {
  return (
    <main>
      <h1>Contact</h1>
      <p className="lead">
        Questions, ideas or corrections? Write to <EmailLink />.
      </p>
      <h2>Who runs this site</h2>
      <p>
        <Operator />
      </p>
      <h2>Your message</h2>
      <p>
        Please don&apos;t send passwords, wallet keys or account details. We
        will never ask for them. The <Link href="/privacy">privacy page</Link>{" "}
        says what happens to the messages you send.
      </p>
    </main>
  );
}
