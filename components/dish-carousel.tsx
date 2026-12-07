"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { formatPrice, signatureDishes } from "@/lib/site";

export function DishCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [highlight, setHighlight] = useState<string | null>(null);

  const syncEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncEdges();
    track.addEventListener("scroll", syncEdges, { passive: true });
    window.addEventListener("resize", syncEdges);
    return () => {
      track.removeEventListener("scroll", syncEdges);
      window.removeEventListener("resize", syncEdges);
    };
  }, [syncEdges]);

  // Search results can ask for a specific dish.
  useEffect(() => {
    const onDish = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      const card = id ? document.getElementById(`dish-${id}`) : null;
      const track = trackRef.current;
      if (!card || !track) return;
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: "smooth" });
      setHighlight(id);
      window.setTimeout(() => setHighlight(null), 2200);
    };
    window.addEventListener("lucknowi:dish", onDish);
    return () => window.removeEventListener("lucknowi:dish", onDish);
  }, []);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "flex size-12 items-center justify-center rounded-full border border-linen/40 transition-colors hover:border-linen hover:bg-linen hover:text-onyx disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-linen/40 disabled:hover:bg-transparent disabled:hover:text-linen";

  return (
    <section id="dishes" aria-labelledby="dishes-title" className="section-y bg-onyx text-linen" data-print="hide">
      <div className="page-x flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 id="dishes-title" className="font-heading text-title font-medium">
            Signature Dishes
          </h2>
          <p className="mt-2 font-script text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-tight text-copper-light">
            Made the royal way
          </p>
        </div>
        <div className="flex gap-3">
          <button type="button" className={arrow} onClick={() => step(-1)} disabled={atStart} aria-label="Previous dishes" aria-controls="dish-track">
            <ArrowLeftIcon className="size-5" />
          </button>
          <button type="button" className={arrow} onClick={() => step(1)} disabled={atEnd} aria-label="Next dishes" aria-controls="dish-track">
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
      </div>

      <ul
        id="dish-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Signature dishes, scroll sideways for more"
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-[max(var(--gutter),calc((100vw-84rem)/2+var(--gutter)))] pb-4 [scrollbar-width:none] focus-visible:outline-offset-[-2px] lg:mt-14 lg:gap-6 [&::-webkit-scrollbar]:hidden"
        style={{ scrollPaddingInline: "max(var(--gutter), calc((100vw - 84rem) / 2 + var(--gutter)))" }}
      >
        {signatureDishes.map((dish) => (
          <li
            key={dish.id}
            id={`dish-${dish.id}`}
            className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2.2)] lg:w-[calc((100%-3rem)/3.3)] xl:w-[calc((100%-4.5rem)/4.2)]"
          >
            <article className="group">
              <div
                className={`relative aspect-[4/5] overflow-hidden bg-onyx-soft outline-2 outline-offset-4 transition-[outline-color] duration-500 ${
                  highlight === dish.id ? "outline-copper" : "outline-transparent"
                }`}
              >
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-(--ease-out-quart) group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-heading text-[1.625rem] leading-tight font-medium">{dish.name}</h3>
                {dish.price ? (
                  <p className="shrink-0 tabular-nums text-pale-oak">{formatPrice(dish.price)}</p>
                ) : dish.note ? (
                  <p className="shrink-0 font-announcement text-sm tracking-[0.06em] text-copper-light uppercase">
                    {dish.note}
                  </p>
                ) : null}
              </div>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-linen/70">{dish.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
