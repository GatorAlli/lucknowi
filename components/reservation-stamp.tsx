"use client";

import { openContact } from "@/lib/client";

/** Circular "Book a table" stamp that straddles the hero edge, as in the reference. */
export function ReservationStamp() {
  return (
    <button
      type="button"
      onClick={() => openContact("reservation")}
      className="group absolute top-0 right-(--gutter) z-10 hidden size-36 -translate-y-1/2 items-center justify-center rounded-full bg-linen text-espresso transition-colors hover:bg-espresso hover:text-linen md:flex lg:size-40"
    >
      <span className="sr-only">Book a table</span>
      <svg
        viewBox="0 0 160 160"
        aria-hidden="true"
        className="absolute inset-0 size-full motion-safe:animate-[spin-slow_28s_linear_infinite] group-hover:[animation-play-state:paused]"
      >
        <path id="stamp-circle" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" fill="none" />
        <text className="fill-current font-sans text-[12.5px] font-medium tracking-[0.24em] uppercase">
          <textPath href="#stamp-circle">Book a table · Book a table ·</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-12" fill="none" stroke="currentColor" strokeWidth="1.2">
        {/* Handi pot: the restaurant's serving vessel */}
        <path d="M8 22h32M10 22c0 9 6 15 14 15s14-6 14-15" />
        <path d="M6 22c0-2 2-3 4-3M42 22c0-2-2-3-4-3" />
        <path d="M17 19c1-4 4-6 7-6s6 2 7 6" />
        <path d="M24 13v-3M21 10h6" />
      </svg>
    </button>
  );
}
