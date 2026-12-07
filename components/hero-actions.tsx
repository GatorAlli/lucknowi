"use client";

import { openContact, scrollToId } from "@/lib/client";

export function HeroActions() {
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={() => openContact("reservation")}
        className="label-caps h-12 rounded-control bg-linen px-8 text-onyx transition-colors hover:bg-pale-oak"
      >
        Book a table
      </button>
      <button
        type="button"
        onClick={() => scrollToId("menu")}
        className="label-caps h-12 rounded-control border border-linen/45 px-8 transition-colors hover:border-linen hover:bg-linen/10"
      >
        See the menu
      </button>
    </div>
  );
}
