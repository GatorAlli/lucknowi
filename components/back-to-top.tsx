"use client";

import { ArrowUpIcon } from "@/components/icons";
import { scrollToId, useScrolledPast } from "@/lib/client";

const toTop = () => {
  scrollToId("top");
  // Move focus to the top of the page so keyboard users continue from there.
  document.querySelector<HTMLElement>("[data-site-header] a[href='#main']")?.focus({ preventScroll: true });
};

/** Floating button that appears once the visitor is well past the hero. */
export function BackToTop() {
  const visible = useScrolledPast(1200);
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      data-print="hide"
      className={`fixed right-(--gutter) bottom-6 z-40 flex size-12 items-center justify-center rounded-full border border-linen/25 bg-onyx text-linen shadow-lg transition-[opacity,translate,background-color] duration-300 hover:bg-espresso ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUpIcon className="size-5" />
    </button>
  );
}

export function BackToTopLink() {
  return (
    <button
      type="button"
      onClick={toTop}
      className="group inline-flex items-center gap-2 self-start text-linen/80 transition-colors hover:text-linen"
      data-print="hide"
    >
      Back to top
      <ArrowUpIcon className="size-4 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
