import Image from "next/image";
import heroImage from "@/public/images/hero-dining-room.jpg";
import { HeroActions } from "@/components/hero-actions";
import { ChevronDownIcon, PinIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-onyx text-linen"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="anim-settle hero-image -z-20 object-cover"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />

      <div className="page-x flex flex-1 flex-col items-center justify-center pt-(--header-h) text-center">
        <h1
          id="hero-title"
          className="anim-rise w-full"
          style={{ animationDelay: "150ms" }}
        >
          <span className="sr-only">
            Lucknowi, Indian and Pakistani restaurant in Dhaka
          </span>
          <Logo
            aria-hidden="true"
            title=""
            className="mx-auto h-auto w-[min(84vw,46rem)]"
          />
        </h1>
        <p
          className="anim-rise -mt-1 font-script text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-none text-pale-oak sm:-mt-3"
          style={{ animationDelay: "350ms" }}
        >
          {site.tagline}
        </p>
        <p
          className="anim-rise mt-8 max-w-[34rem] text-lead text-linen/85"
          style={{ animationDelay: "500ms" }}
        >
          Nihari, galouti and dum biryani from the kitchens of Lucknow, cooked
          on Khilji Road in Dhaka.
        </p>
        <div className="anim-rise mt-10" style={{ animationDelay: "650ms" }}>
          <HeroActions />
        </div>
      </div>

      <div
        className="anim-rise page-x pb-6 sm:pb-8"
        style={{ animationDelay: "800ms" }}
      >
        <div className="grid grid-cols-1 items-center gap-4 border-t border-linen/20 pt-5 sm:grid-cols-[1fr_auto_1fr]">
          <a
            href={site.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 justify-self-center transition-colors hover:text-pale-oak sm:justify-self-start"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-linen/30 transition-colors group-hover:border-pale-oak">
              <PinIcon className="size-4" />
            </span>
            <span className="label-caps">{site.address.full}</span>
          </a>
          <a
            href="#story"
            aria-label="Scroll to our story"
            className="hidden size-11 items-center justify-center justify-self-center rounded-full text-linen/80 transition-colors hover:text-linen sm:flex"
          >
            <ChevronDownIcon className="size-6 motion-safe:animate-bounce" />
          </a>
          <p className="hidden justify-self-end label-caps whitespace-nowrap text-linen/80 lg:mr-44 lg:block">
            Open every day from 4 PM
          </p>
        </div>
      </div>
    </section>
  );
}
