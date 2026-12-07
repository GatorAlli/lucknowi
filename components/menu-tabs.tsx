"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PrintIcon } from "@/components/icons";
import { formatPrice, menu } from "@/lib/site";

export function MenuTabs() {
  const [active, setActive] = useState(menu[0].id);
  const [flash, setFlash] = useState<string | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const baseId = useId();

  useEffect(() => {
    const onTab = (e: Event) => {
      const { categoryId, itemName } = (e as CustomEvent<{ categoryId: string; itemName?: string }>).detail ?? {};
      if (!categoryId) return;
      setActive(categoryId);
      if (itemName) {
        const key = `${categoryId}:${itemName}`;
        setFlash(key);
        window.setTimeout(() => setFlash((f) => (f === key ? null : f)), 2400);
      }
    };
    window.addEventListener("lucknowi:menu-tab", onTab);
    return () => window.removeEventListener("lucknowi:menu-tab", onTab);
  }, []);

  // Keep the selected tab visible in the scrollable tab strip on small screens.
  useEffect(() => {
    tabRefs.current[active]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const ids = menu.map((c) => c.id);
    const i = ids.indexOf(active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % ids.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ids.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(ids[next]);
    tabRefs.current[ids[next]]?.focus();
  };

  return (
    <section id="menu" aria-labelledby="menu-title" className="section-y bg-onyx-soft text-linen" data-print="plain">
      <div className="page-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2 id="menu-title" className="font-heading text-title font-medium">
              The Menu
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-linen/70">
              Prices in taka. Dishes marked serves 2 or serves 3 are portioned to share. VAT applies as per
              government rules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="label-caps flex h-12 items-center gap-3 rounded-control border border-linen/40 px-6 transition-colors hover:border-linen hover:bg-linen hover:text-onyx"
            data-print="hide"
          >
            <PrintIcon className="size-4" />
            Print the menu
          </button>
        </div>
      </div>

      {/* Sticky category bar sits directly under the fixed site header. */}
      <div className="sticky top-(--header-h) z-30 mt-12 border-y border-linen/12 bg-onyx-soft" data-print="hide">
        <div className="page-x">
          <div
            role="tablist"
            aria-label="Menu categories"
            onKeyDown={onKeyDown}
            className="-mx-(--gutter) flex overflow-x-auto px-(--gutter) [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {menu.map((c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[c.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  className={`relative shrink-0 px-4 py-5 text-[0.9375rem] whitespace-nowrap transition-colors first:pl-0 focus-visible:outline-offset-[-4px] sm:px-5 ${
                    selected ? "text-linen" : "text-linen/60 hover:text-linen"
                  }`}
                >
                  {c.subtitle}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 bottom-0 h-0.5 bg-copper transition-transform duration-300 sm:inset-x-5 ${
                      selected ? "scale-x-100" : "scale-x-0"
                    } [button:first-child>&]:left-0`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="page-x">
        {menu.map((c) => {
          const selected = c.id === active;
          return (
            <div
              key={c.id}
              role="tabpanel"
              id={`${baseId}-panel-${c.id}`}
              aria-labelledby={`${baseId}-tab-${c.id}`}
              tabIndex={0}
              data-menu-panel
              className={`pt-12 focus-visible:outline-offset-8 lg:pt-14 ${selected ? "block" : "hidden"} print:block print:pt-6`}
            >
              <h3 className="font-script text-[2.5rem] leading-none text-copper-light sm:text-5xl">{c.title}</h3>
              <ul className="mt-8 grid gap-x-16 md:grid-cols-2">
                {c.items.map((item) => {
                  const key = `${c.id}:${item.name}`;
                  const meta = [item.serves, item.detail].filter(Boolean).join(" · ");
                  return (
                    <li
                      key={item.name}
                      ref={(el) => {
                        if (el && flash === key) el.scrollIntoView({ block: "center", behavior: "smooth" });
                      }}
                      className={`flex items-baseline justify-between gap-6 border-b border-linen/12 py-5 transition-colors duration-700 ${
                        flash === key ? "bg-linen/10" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-heading text-[1.5rem] leading-snug font-medium">{item.name}</p>
                        {(meta || item.recommended) && (
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-linen/65">
                            {meta && <span>{meta}</span>}
                            {item.recommended && (
                              <span className="label-caps flex items-center gap-1.5 text-copper-light">
                                <svg viewBox="0 0 12 12" aria-hidden="true" className="size-2.5" fill="currentColor">
                                  <path d="M6 0l1.1 4.9L12 6l-4.9 1.1L6 12 4.9 7.1 0 6l4.9-1.1z" />
                                </svg>
                                Recommended
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 tabular-nums text-pale-oak">
                        {item.price ? formatPrice(item.price) : "MRP"}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
