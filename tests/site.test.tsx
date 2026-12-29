import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Home from "@/app/page";
import { SiteFooter } from "@/components/SiteFooter";

afterEach(cleanup);

test("the main page has one headline, and says its drawing is not data", () => {
  render(<Home />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByText("Illustration only, not market data.")).toBeTruthy();
});

test("the footer says the site gives no financial advice", () => {
  render(<SiteFooter />);
  expect(screen.getByText(/Nothing on this site is financial advice/)).toBeTruthy();
});

test("the footer shows links only for pages it is given", () => {
  const { rerender } = render(<SiteFooter links={[]} />);
  expect(screen.queryByRole("navigation")).toBeNull();
  rerender(<SiteFooter links={[{ href: "/contact", text: "Contact" }]} />);
  expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("/contact");
});
