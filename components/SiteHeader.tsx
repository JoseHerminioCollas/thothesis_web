"use client";

import Link from "next/link";
import { type MouseEvent, useRef } from "react";
import { AboutText } from "./AboutText";

/**
 * The wordmark with its line, and a question mark that opens About: a panel that floats over
 * the page. The browser closes it with Escape and gives the focus back.
 */
export function SiteHeader() {
  const about = useRef<HTMLDialogElement>(null);

  // A click beside the panel closes it, and so does following one of its links.
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as Element;
    if (target === event.currentTarget || target.closest("a"))
      about.current?.close();
  };

  return (
    <>
      <header>
        <div className="site-name">
          <Link href="/">THOTHESIS</Link>
          <span>Understand the market</span>
        </div>
        <button
          type="button"
          className="round-button"
          aria-label="About THOTHESIS"
          aria-haspopup="dialog"
          title="About THOTHESIS"
          onClick={() => about.current?.showModal()}
        >
          ?
        </button>
      </header>
      <dialog
        ref={about}
        className="about"
        aria-labelledby="about-title"
        onClick={onClick}
      >
        <div className="about-content">
          <button
            type="button"
            className="round-button close"
            aria-label="Close"
            title="Close"
            onClick={() => about.current?.close()}
          >
            ×
          </button>
          <h2 id="about-title">About THOTHESIS</h2>
          <AboutText />
        </div>
      </dialog>
    </>
  );
}
