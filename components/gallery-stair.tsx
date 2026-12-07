"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import interiorLamps from "@/public/images/gallery-interior-lamps.jpg";
import beefBihari from "@/public/images/gallery-beef-bihari.jpg";
import nihari from "@/public/images/gallery-nihari.jpg";
import interiorHall from "@/public/images/gallery-interior-hall.jpg";
import biryani from "@/public/images/gallery-biryani.jpg";
import galoutiKeema from "@/public/images/gallery-galouti-keema.jpg";
import layaliLubnan from "@/public/images/gallery-layali-lubnan.jpg";

type Shot = { src: StaticImageData; alt: string; mobile: boolean };

// Order is left to right. The middle shot (index 3) carries the word "of" and never moves.
const shots: Shot[] = [
  {
    src: interiorLamps,
    alt: "Woven pendant lamps and hanging ferns over the brick wall of the dining room",
    mobile: false,
  },
  {
    src: beefBihari,
    alt: "Beef Bihari Masala in a hammered copper karahi, swirled with cream",
    mobile: true,
  },
  {
    src: nihari,
    alt: "Nalli nihari with a beef shank bone, served in a steel bowl",
    mobile: true,
  },
  {
    src: interiorHall,
    alt: "The Lucknowi dining hall with wooden tables and arched wall niches",
    mobile: true,
  },
  {
    src: biryani,
    alt: "Beef Awadhi biryani with saffron rice in a copper handi",
    mobile: true,
  },
  {
    src: galoutiKeema,
    alt: "A spoonful of chicken galouti keema lifted from a bowl of cream",
    mobile: true,
  },
  {
    src: layaliLubnan,
    alt: "Layali Lubnan topped with pistachio and dried rose petals",
    mobile: false,
  },
];

/**
 * Seven photographs sit on one line. Once the line is well into view they step
 * into a staircase on their own. The motion is a CSS transition (globals.css);
 * this component only toggles `data-open` on the stage.
 */
export function GalleryStair() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const middle = stage?.querySelector("[data-middle]");
    if (!stage || !middle) return;

    // Play when the middle shot, which never moves, is clear of the bottom edge.
    const open = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting))
          stage.dataset.open = "";
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.5 },
    );
    // Rewind only once the stage is out of sight below, so it can play again.
    const rewind = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0)
        delete stage.dataset.open;
    });

    open.observe(middle);
    rewind.observe(stage);
    return () => {
      open.disconnect();
      rewind.disconnect();
    };
  }, []);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="overflow-hidden bg-espresso section-y text-linen"
      data-print="hide"
    >
      <h2 id="gallery-title" className="sr-only">
        Taste of Tradition: a look inside Lucknowi
      </h2>
      <div className="page-x">
        <div ref={stageRef} className="stair-stage">
          <span aria-hidden="true" className="stair-word stair-word--start">
            Taste
          </span>
          {shots.map((shot, i) => {
            const mobileIndex = shots
              .slice(0, i)
              .filter((s) => s.mobile).length;
            return (
              <figure
                key={shot.alt}
                className="stair-shot"
                data-mobile={shot.mobile ? "" : undefined}
                data-middle={i === 3 ? "" : undefined}
                style={
                  {
                    "--i": i,
                    "--j": shot.mobile ? mobileIndex : 0,
                    "--z": 10 - Math.abs(i - 3),
                  } as React.CSSProperties
                }
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  placeholder="blur"
                  sizes="(max-width: 640px) 32vw, 22vw"
                  className="size-full object-cover"
                />
              </figure>
            );
          })}
          <span aria-hidden="true" className="stair-word stair-word--middle">
            of
          </span>
          <span aria-hidden="true" className="stair-word stair-word--end">
            Tradition
          </span>
        </div>
        <p className="mx-auto mt-12 max-w-[46ch] text-center text-[1.0625rem] leading-relaxed text-linen/80 lg:mt-16">
          Copper handis, clay bowls and a dining room lit by woven lamps. Every
          dish here is photographed in our own kitchen.
        </p>
      </div>
    </section>
  );
}
