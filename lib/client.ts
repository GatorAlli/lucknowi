"use client";

import { useEffect, useState } from "react";

export type ContactReason =
  | "reservation"
  | "event"
  | "menu"
  | "feedback"
  | "other";

/** Scrolls to the contact section and asks the guided form to preselect a reason. */
export function openContact(reason: ContactReason) {
  scrollToId("contact");
  window.dispatchEvent(
    new CustomEvent("lucknowi:contact", { detail: { reason } }),
  );
}

/** Switches the menu section to a category and optionally highlights one item. */
export function showMenuCategory(categoryId: string, itemName?: string) {
  window.dispatchEvent(
    new CustomEvent("lucknowi:menu-tab", {
      detail: { categoryId, itemName },
    }),
  );
  scrollToId("menu");
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (history.replaceState) history.replaceState(null, "", `#${id}`);
}

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolledPast(threshold = 8) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = () => setPast(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return past;
}

/** Id of the section currently crossing the upper third of the viewport. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}
