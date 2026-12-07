"use client";

import { CloseIcon, SearchIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { useModalDialog } from "@/components/use-modal-dialog";
import { scrollToId, useActiveSection } from "@/lib/client";
import { navLinks, site } from "@/lib/site";

const sectionIds = navLinks.map((l) => l.id);

/** Two short strokes that rotate into a plus sign on hover, echoing the reference "+ Menu". */
export function MenuIcon() {
  return (
    <span aria-hidden="true" className="relative block size-3.5">
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current transition-transform duration-300 group-hover:rotate-90" />
    </span>
  );
}

type Props = { open: boolean; onClose: () => void; onSearch: () => void };

export function NavOverlay({ open, onClose, onSearch }: Props) {
  const ref = useModalDialog(open, onClose);
  const active = useActiveSection(sectionIds);

  const go = (id: string) => {
    ref.current?.close();
    // Let the dialog release scroll lock before scrolling.
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <dialog
      ref={ref}
      aria-label="Site navigation"
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-onyx p-0 text-linen backdrop:bg-onyx/60 open:flex open:flex-col motion-safe:open:animate-[rise-in_0.35s_var(--ease-out-quart)]"
    >
      <div className="border-b border-linen/15">
        <div className="page-x">
          <div className="grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-stretch border-linen/15 sm:border-x">
            <div className="flex items-stretch">
              <button
                type="button"
                onClick={onClose}
                className="flex min-w-11 items-center gap-3 pr-4 label-caps transition-colors hover:text-pale-oak sm:pr-6 lg:pl-6"
                autoFocus
              >
                <CloseIcon className="size-4" />
                <span>Close</span>
              </button>
            </div>
            <div className="flex items-center justify-center px-4">
              <Logo title="Lucknowi" className="h-auto w-27 sm:w-32 lg:w-36" />
            </div>
            <div className="flex items-stretch justify-end">
              <button
                type="button"
                onClick={onSearch}
                className="flex items-center gap-3 border-linen/15 pl-4 label-caps transition-colors hover:text-pale-oak sm:border-l sm:px-6"
              >
                <SearchIcon className="size-4" />
                <span className="hidden sm:inline">Search</span>
                <span className="sr-only sm:hidden">Search the site</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="page-x flex flex-1 flex-col">
        <div className="grid flex-1 gap-12 border-linen/15 px-0 py-10 sm:border-x sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-0 lg:px-0 lg:py-0">
          <nav
            aria-label="Sections"
            className="flex flex-col justify-center lg:px-12 lg:py-16"
          >
            <ol className="space-y-1">
              {navLinks.map((link, i) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(link.id);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`group flex items-baseline gap-5 py-1.5 transition-colors ${
                        isActive ? "text-copper-light" : "hover:text-pale-oak"
                      }`}
                    >
                      <span className="w-6 font-sans text-xs text-linen/50 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-heading text-[2.25rem] leading-[1.1] font-medium sm:text-5xl lg:text-[3.5rem]">
                        {link.label}
                      </span>
                      {isActive && (
                        <span className="sr-only">(current section)</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="flex flex-col justify-end gap-10 border-linen/15 pb-4 lg:border-l lg:p-12">
            <div>
              <p className="label-caps text-linen/60">Visit</p>
              <p className="mt-3 text-lg leading-relaxed">
                {site.address.line1}
                <br />
                {site.address.line2}
              </p>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm text-pale-oak underline decoration-linen/30 underline-offset-4 transition-colors hover:text-linen hover:decoration-linen"
              >
                Open in Google Maps
              </a>
            </div>
            <div>
              <p className="label-caps text-linen/60">Hours</p>
              <dl className="mt-3 space-y-2 text-[0.9375rem]">
                {site.hours.map((h) => (
                  <div
                    key={h.service}
                    className="flex flex-col sm:flex-row sm:justify-between sm:gap-x-6"
                  >
                    <dt className="text-linen/80">
                      {h.days}, {h.service.toLowerCase()}
                    </dt>
                    <dd className="tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="label-caps text-linen/60">Order online</p>
              <ul className="mt-1 flex flex-wrap gap-x-6">
                {site.delivery.map((d) => (
                  <li key={d.label}>
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center label-caps transition-colors hover:text-pale-oak"
                    >
                      {d.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <a
                href={site.phone.href}
                className="font-heading text-3xl tabular-nums transition-colors hover:text-pale-oak"
              >
                {site.phone.display}
              </a>
              <ul className="flex gap-6">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="label-caps transition-colors hover:text-pale-oak"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
