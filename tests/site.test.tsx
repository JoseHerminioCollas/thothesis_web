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

test("the chart has a title that says it is a sample, and how to read it", () => {
  render(<Home />);
  const chart = screen.getByRole("figure", { name: "Bitcoin daily price (sample)" });
  expect(chart.textContent).toContain("Each candle is one day.");
});

test("the footer has the copyright and credits Goatstone", () => {
  render(<SiteFooter />);
  expect(screen.getByRole("contentinfo").textContent).toContain(
    "© 2026 Goatstone · Design and development by Goatstone",
  );
  expect(screen.getByRole("link", { name: "Goatstone" }).getAttribute("href")).toBe("https://goatstone.com");
});

test("the footer shows links only for pages it is given", () => {
  const { rerender } = render(<SiteFooter links={[]} />);
  expect(screen.queryByRole("navigation")).toBeNull();
  rerender(<SiteFooter links={[{ href: "/contact", text: "Contact" }]} />);
  expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("/contact");
});
