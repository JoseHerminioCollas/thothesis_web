import Link from "next/link";
import { EmailLink, Operator } from "./site";

/** What the site is, what its name means and who runs it. */
export function AboutText() {
  return (
    <>
      <p className="tagline">
        Understand the market. Discover the connections.
      </p>
      <p>
        THOTHESIS is building crypto market intelligence through interactive
        data visualization. The site is on its way.
      </p>
      <h3>What this will be</h3>
      <p>
        A place to explore crypto markets through charts you can interact with,
        made to help you see what the data shows and how it connects.
      </p>
      <h3>What comes first</h3>
      <p>
        One chart, done clearly: a candlestick view of Bitcoin&apos;s daily
        price and trading volume, updated weekly, with its source and last
        update always shown.
      </p>
      <h3>The name</h3>
      <p>
        THOTHESIS joins Thoth, the Egyptian god of writing, measurement and
        knowledge, with <em>noesis</em>, the Greek word for understanding.
      </p>
      <h3>Data and sources</h3>
      <p>
        There is no market data on the site yet. When the first chart arrives,
        its source and terms will be named here.
      </p>
      <h3>Who runs it</h3>
      <p>
        <Operator /> Write to <EmailLink />, or read about{" "}
        <Link href="/privacy">privacy</Link> and the{" "}
        <Link href="/terms">terms of service</Link>.
      </p>
      <h3>Good to know</h3>
      <p>Nothing on this site is financial advice.</p>
      <p>
        This site sets no cookies and uses no analytics. It is hosted by GitHub,
        which may log visitors&apos; IP addresses.
      </p>
    </>
  );
}
