"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { MenuIcon, NavOverlay } from "@/components/nav-overlay";
import { SiteSearch } from "@/components/site-search";
import {
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
} from "@/components/icons";
import { openContact, useScrolledPast } from "@/lib/client";
import { site } from "@/lib/site";

const socialIcons = { Facebook: FacebookIcon, Instagram: InstagramIcon };

export function SiteHeader() {
  const scrolled = useScrolledPast(12);
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  // Scroll progress written straight to the DOM so scrolling never re-renders React.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // "/" or Cmd/Ctrl+K opens search from anywhere except text fields.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !typing)
      ) {
        e.preventDefault();
        setNavOpen(false);
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const divider = scrolled ? "border-linen/15" : "border-transparent";
  const cell = `flex h-full items-center border-l transition-colors duration-300 ${divider}`;

  return (
    <>
      <header
        data-site-header
        className={`fixed inset-x-0 top-0 z-50 text-linen transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-b border-linen/15 bg-onyx/72 backdrop-blur-md backdrop-saturate-150"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <a
          href="#main"
          className="absolute top-2 left-2 z-10 -translate-y-20 bg-linen px-4 py-3 label-caps text-onyx focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="page-x">
          <div
            className={`grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-stretch transition-colors duration-300 sm:border-x ${divider}`}
          >
            {/* Left cluster */}
            <div className="flex items-stretch">
              <button
                type="button"
                onClick={() => setNavOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={navOpen}
                className="group flex min-w-11 items-center gap-3 pr-4 label-caps transition-colors hover:text-pale-oak sm:pr-6 lg:pl-6"
              >
                <MenuIcon />
                <span>Menu</span>
              </button>
              {/* Below sm there is no room; the menu overlay lists these. */}
              <button
                type="button"
                popoverTarget="order-online"
                className={`${cell} hidden gap-2 px-4 label-caps whitespace-nowrap transition-colors hover:text-pale-oak sm:flex xl:px-6`}
              >
                Order online
                <ChevronDownIcon className="size-4" />
              </button>
              {/* Pinned under the header; tethered to the button where anchor positioning exists. */}
              <div
                id="order-online"
                popover="auto"
                className="fixed inset-auto top-(--header-h) left-(--gutter) m-0 min-w-48 border border-linen/15 bg-onyx py-2 text-linen supports-[position-area:block-end]:top-auto supports-[position-area:block-end]:left-auto supports-[position-area:block-end]:[position-area:block-end_span-inline-end]"
              >
                <ul>
                  {site.delivery.map((d) => (
                    <li key={d.label}>
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-11 items-center px-5 label-caps transition-colors hover:bg-linen hover:text-onyx"
                      >
                        {d.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Logo */}
            <a
              href="#top"
              className="flex items-center justify-center px-4 transition-opacity hover:opacity-80"
              aria-label="Lucknowi, back to top"
            >
              <Logo title="Lucknowi" className="h-auto w-27 sm:w-32 lg:w-36" />
            </a>

            {/* Right cluster */}
            <div className="flex items-stretch justify-end">
              {/* Below lg there is no room; the menu overlay lists these. */}
              <ul className={`${cell} hidden px-3 lg:flex`}>
                {site.social.map((s) => {
                  const SocialIcon = socialIcons[s.label];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Lucknowi on ${s.label}`}
                        className="flex size-11 items-center justify-center transition-colors hover:text-pale-oak"
                      >
                        <SocialIcon className="size-5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href={site.phone.href}
                className={`${cell} justify-center gap-3 border-l-0 px-0 transition-colors hover:text-pale-oak sm:border-l sm:px-4 xl:px-6`}
                aria-label={`Call ${site.phone.display}`}
              >
                <PhoneIcon className="size-5 sm:size-4" />
                <span className="hidden label-caps tabular-nums xl:inline">
                  {site.phone.display}
                </span>
              </a>
              <button
                type="button"
                onClick={() => openContact("reservation")}
                className={`${cell} hidden px-4 label-caps whitespace-nowrap transition-colors hover:bg-linen hover:text-onyx lg:flex xl:px-6`}
              >
                Book a table
              </button>
            </div>
          </div>
        </div>
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-copper"
        />
      </header>

      <NavOverlay
        open={navOpen}
        onClose={() => setNavOpen(false)}
        onSearch={() => {
          setNavOpen(false);
          setSearchOpen(true);
        }}
      />
      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
