import Image from "next/image";
import payaImage from "@/public/images/feature-bakri-ki-paya.jpg";
import saabziImage from "@/public/images/dish-saabzi-ki-bahaar.jpg";
import { BreakfastAction } from "@/components/breakfast-action";
import { breakfastDishes } from "@/lib/site";

export function Breakfast() {
  const [paya, saabzi] = breakfastDishes;
  return (
    <section id="breakfast" aria-labelledby="breakfast-title" className="section-y bg-linen text-onyx" data-print="hide">
      <div className="page-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden bg-pale-oak lg:order-none">
          <Image
            src={payaImage}
            alt="Bakri Ki Paya in a clay bowl, topped with coriander, ginger and green chilli, with paratha behind"
            fill
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 42rem"
            className="object-cover"
          />
          <p className="absolute top-0 left-0 bg-espresso px-4 py-2.5 font-announcement text-sm tracking-[0.06em] text-linen uppercase sm:text-base">
            Thu · Fri · Sat
          </p>
        </div>

        <div>
          <p className="font-announcement text-base tracking-[0.04em] text-espresso uppercase sm:text-lg">
            Available Thursday to Saturday, 7:30 AM to 10:30 AM
          </p>
          <h2
            id="breakfast-title"
            className="mt-4 font-promo text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[0.95] font-extrabold tracking-[-0.02em] uppercase"
          >
            Weekend breakfast
          </h2>
          <p className="mt-6 max-w-[48ch] text-[1.0625rem] leading-[1.7] text-ink-muted">
            Three mornings a week the kitchen opens early for slow-cooked paya and seasonal
            vegetables, served with hot paratha.
          </p>

          <div className="mt-10 divide-y divide-border border-y border-border">
            <article className="py-7">
              <h3 className="font-script text-[clamp(2.5rem,2rem+2vw,3.5rem)] leading-none text-espresso">
                {paya.name}
              </h3>
              <p className="mt-3 max-w-[50ch] leading-relaxed text-ink-muted">{paya.description}</p>
            </article>
            <article className="flex items-center gap-5 py-7 sm:gap-7">
              <div className="min-w-0 flex-1">
                <h3 className="font-script text-[clamp(2.5rem,2rem+2vw,3.5rem)] leading-none text-espresso">
                  {saabzi.name}
                </h3>
                <p className="mt-3 max-w-[50ch] leading-relaxed text-ink-muted">{saabzi.description}</p>
              </div>
              <div className="relative size-24 shrink-0 overflow-hidden bg-pale-oak sm:size-28">
                <Image
                  src={saabziImage}
                  alt="Saabzi Ki Bahaar in a clay bowl"
                  fill
                  placeholder="blur"
                  sizes="112px"
                  className="object-cover"
                />
              </div>
            </article>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BreakfastAction />
            <p className="text-sm text-ink-muted">Photos are for visual representation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
