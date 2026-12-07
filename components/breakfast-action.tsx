"use client";

import { openContact } from "@/lib/client";

export function BreakfastAction() {
  return (
    <button
      type="button"
      onClick={() => openContact("reservation")}
      className="label-caps h-12 rounded-control bg-espresso px-8 text-linen transition-colors hover:bg-espresso-deep"
    >
      Reserve a breakfast table
    </button>
  );
}
