import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";

// Opened and closed here by its attribute, whether or not jsdom has the methods.
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(cleanup);

const open = () => {
  render(<SiteHeader />);
  const button = screen.getByRole("button", { name: "About THOTHESIS" });
  expect(button.textContent).toBe("?");
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(button);
  return screen.getByRole("dialog", { name: "About THOTHESIS" });
};

test("the header has the site's name and its line", () => {
  render(<SiteHeader />);
  expect(screen.getByRole("link", { name: "THOTHESIS" }).getAttribute("href")).toBe("/");
  expect(screen.getByRole("banner").textContent).toContain("Understand the market");
});

test("the question mark opens a panel about the site", () => {
  const panel = open();
  expect([...panel.querySelectorAll("h3")].map((h) => h.textContent)).toEqual([
    "What this will be",
    "What comes first",
    "The name",
    "Data and sources",
    "Who runs it",
    "Good to know",
  ]);
  expect(panel.textContent).toContain("Understand the market. Discover the connections.");
  expect(panel.textContent).toContain("Nothing on this site is financial advice.");
  expect(panel.textContent).toContain("This site sets no cookies and uses no analytics.");
});

test("its × closes it, and so does a click beside it", () => {
  const panel = open();
  fireEvent.click(screen.getByText("The name"));
  expect(panel.hasAttribute("open")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(panel.hasAttribute("open")).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "About THOTHESIS" }));
  fireEvent.click(panel);
  expect(panel.hasAttribute("open")).toBe(false);
});

test("following one of its links closes it", () => {
  const panel = open();
  const link = screen.getByRole("link", { name: "privacy" });
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(panel.hasAttribute("open")).toBe(false);
});
