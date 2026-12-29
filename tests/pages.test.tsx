import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import Contact from "@/app/contact/page";
import Privacy from "@/app/privacy/page";
import Terms from "@/app/terms/page";
import { SiteFooter } from "@/components/SiteFooter";

afterEach(cleanup);

describe.each([
  ["Contact", Contact],
  ["Privacy", Privacy],
  ["Terms of Service", Terms],
])("%s", (title, Page) => {
  test("has its title as the one main heading", () => {
    render(<Page />);
    expect(screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent)).toEqual([title]);
  });

  test("says who runs the site, and gives the contact address", () => {
    const { container } = render(<Page />);
    expect(container.textContent).toContain(
      "THOTHESIS is run by Jose Collas, working under the name Goatstone, based in Peru.",
    );
    expect(container.textContent).not.toContain("LLC");
    const email = screen.getAllByRole("link", { name: "hello@thothesis.xyz" })[0];
    expect(email.getAttribute("href")).toBe("mailto:hello@thothesis.xyz");
  });
});

test("a page's date is the day given, in any time zone", () => {
  render(<Privacy />);
  expect(screen.getByText("29 December 2026").getAttribute("datetime")).toBe("2026-12-29");
});

test("the footer links to every page", () => {
  render(<SiteFooter />);
  expect(within(screen.getByRole("navigation")).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
    "/contact",
    "/privacy",
    "/terms",
  ]);
});
