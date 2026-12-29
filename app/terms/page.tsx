import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink, Operator, Updated } from "@/components/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms for using THOTHESIS: information only, not financial advice.",
};

export default function Terms() {
  return (
    <main>
      <h1>Terms of Service</h1>
      <Updated day="2026-12-29" />
      <p className="lead">
        THOTHESIS gives information about crypto markets. It does not give
        financial advice.
      </p>

      <h2>About these terms</h2>
      <p>
        <Operator /> By using this site, you agree to these terms. If you
        don&apos;t agree, please don&apos;t use it.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Everything here is for general information. Nothing on this site is
        financial, investment, legal or tax advice, or an offer or
        recommendation to buy, sell or hold anything. Crypto assets can lose
        all of their value. Your decisions are your own, so do your own
        research, and talk to a qualified adviser if you need advice.
      </p>

      <h2>Accuracy</h2>
      <p>
        We try to keep the site correct, but we don&apos;t promise that it is
        complete, accurate or up to date. Market data can be late, estimated
        or wrong. Past prices don&apos;t tell you what will happen next.
      </p>

      <h2>Using the site</h2>
      <p>
        The site is free to use. Please don&apos;t use it to break the law,
        try to damage it or get around its security, or present it as your
        own.
      </p>

      <h2>Content</h2>
      <p>
        The text, design and original graphics on this site belong to
        Jose Collas, working as Goatstone, unless we say otherwise. You may
        link to the site and quote short parts of it with credit. Market data
        and software from others belong to their owners and have their own
        terms.
      </p>

      <h2>Changes and availability</h2>
      <p>
        The site is new and will change. We may change, pause or remove any
        part of it. We may also update these terms, and the date at the top
        shows the last change.
      </p>

      <h2>Limits on our responsibility</h2>
      <p>
        The site is provided as it is, without guarantees. As far as the law
        allows, we are not responsible for losses that come from using the
        site, relying on it, or not being able to use it. Nothing in these
        terms takes away rights that the law does not let you give up.
      </p>

      <h2>Law</h2>
      <p>
        The law of Peru applies to these terms, along with any consumer
        protections you have where you live.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <EmailLink />, or see the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </main>
  );
}
