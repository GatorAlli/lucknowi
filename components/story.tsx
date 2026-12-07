import { ReservationStamp } from "@/components/reservation-stamp";

/** Small arched label, set on an SVG path like a stamped menu heading. */
function ArchedMark() {
  return (
    <div className="mx-auto w-44 text-espresso" aria-hidden="true">
      <svg viewBox="0 0 200 92" className="w-full overflow-visible">
        <path id="story-arc" d="M 22 78 A 78 78 0 0 1 178 78" fill="none" />
        <text className="fill-current font-sans text-[15px] font-medium tracking-[0.22em] uppercase">
          <textPath href="#story-arc" startOffset="50%" textAnchor="middle">
            The Awadhi Table
          </textPath>
        </text>
        <text
          x="100"
          y="70"
          textAnchor="middle"
          className="fill-current font-sans text-[10px] font-medium tracking-[0.2em] uppercase"
        >
          on
        </text>
      </svg>
      <p className="-mt-3 text-center font-script text-[1.75rem] leading-none">Khilji Road</p>
    </div>
  );
}

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="section-y relative isolate bg-linen text-onyx"
    >
      {/* Oversized script initial, the quiet watermark from the reference. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[46%] font-script text-[clamp(28rem,60vw,52rem)] leading-none text-pale-oak/35">
          L
        </span>
      </div>

      <ReservationStamp />

      <div className="page-x flex flex-col items-center text-center">
        <h2 id="story-title" className="sr-only">
          Our story
        </h2>
        <ArchedMark />
        <p className="mt-10 max-w-[30ch] font-heading text-[clamp(1.625rem,1.2rem+1.6vw,2.5rem)] leading-[1.25] font-medium text-onyx sm:max-w-[34ch]">
          Lucknowi brings the cooking of Lucknow&rsquo;s royal kitchens to Dhaka: deep, slow nihari,
          galouti soft enough to break with a spoon, and basmati sealed and finished on dum.
        </p>
        <p className="mt-8 max-w-[58ch] text-[1.0625rem] leading-[1.7] text-ink-muted">
          Our menu is short and focused on Indian and Pakistani dishes. Many of the curries are made
          to share between two or three, and from Thursday to Saturday the kitchen opens early for
          paya and fresh paratha.
        </p>
        <div aria-hidden="true" className="mt-12 flex flex-col items-center text-copper">
          <span className="h-20 w-px bg-current" />
          <svg viewBox="0 0 24 24" className="mt-2 size-3.5" fill="currentColor">
            <path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
