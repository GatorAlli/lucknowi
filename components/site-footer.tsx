import { BackToTopLink } from "@/components/back-to-top";
import { CopyButton } from "@/components/copy-button";
import { Logo } from "@/components/logo";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      id="visit"
      aria-labelledby="footer-title"
      className="bg-onyx py-(--gutter) text-linen"
      data-print="plain"
    >
      <div className="page-x">
        <div className="bg-espresso px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div className="flex flex-col justify-between gap-10">
              <Logo className="h-auto w-40 text-linen" />
              <p
                id="footer-title"
                className="font-heading text-[clamp(2.5rem,1.8rem+2.6vw,4rem)] leading-[1.02] font-medium uppercase"
              >
                The taste of Lucknow, served in Dhaka.
              </p>
            </div>

            <div>
              <div className="grid gap-10 border-b border-linen/20 pb-10 sm:grid-cols-2">
                <div>
                  <p className="label-caps text-linen">Stay in touch</p>
                  <p className="mt-3 max-w-[46ch] leading-relaxed text-linen/80">
                    New dishes and weekend specials are posted first on our
                    pages.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-3" data-print="hide">
                    {site.social.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-11 items-center rounded-control border border-linen/35 px-5 label-caps transition-colors hover:border-linen hover:bg-linen hover:text-espresso"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div data-print="hide">
                  <p className="label-caps text-linen">Order online</p>
                  <p className="mt-3 max-w-[46ch] leading-relaxed text-linen/80">
                    Have Lucknowi delivered through your usual app.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-3" data-print="hide">
                    {site.delivery.map((d) => (
                      <li key={d.label}>
                        <a
                          href={d.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-11 items-center rounded-control border border-linen/35 px-5 label-caps transition-colors hover:border-linen hover:bg-linen hover:text-espresso"
                        >
                          {d.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-10 pt-10 sm:grid-cols-2 xl:grid-cols-[0.8fr_1.3fr_1.2fr]">
                <nav aria-label="Footer">
                  <p className="label-caps">Navigation</p>
                  <ul className="mt-4 space-y-2.5">
                    {navLinks.map((l) => (
                      <li key={l.id}>
                        <a
                          href={`#${l.id}`}
                          className="text-[0.9375rem] text-linen/80 transition-colors hover:text-linen"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div>
                  <p className="label-caps">Opening hours</p>
                  <dl className="mt-4 space-y-4 text-[0.9375rem]">
                    {site.hours.map((h) => (
                      <div key={h.service}>
                        <dt className="text-linen/70">
                          {h.days}, {h.service.toLowerCase()}
                        </dt>
                        <dd className="mt-0.5 tabular-nums">{h.time}</dd>
                      </div>
                    ))}
                    <div>
                      <dt className="text-linen/70">Average spend</dt>
                      <dd className="mt-0.5">{site.pricePerPerson}</dd>
                    </div>
                  </dl>
                </div>

                <div className="sm:col-span-2 xl:col-span-1">
                  <p className="label-caps">Contact</p>
                  <dl className="mt-4 space-y-4 text-[0.9375rem]">
                    <div>
                      <dt className="text-xs text-linen/70">Address</dt>
                      <dd className="mt-0.5 flex items-start justify-between gap-3">
                        <a
                          href={site.address.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline hover:underline-offset-4"
                        >
                          {site.address.line1}
                          <br />
                          {site.address.line2}
                        </a>
                        <CopyButton
                          value={site.address.full}
                          label="address"
                          className="-mt-1 text-linen/75 hover:bg-linen/10 hover:text-linen"
                        />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-linen/70">Phone</dt>
                      <dd className="mt-0.5 flex items-center justify-between gap-3">
                        <a
                          href={site.phone.href}
                          className="tabular-nums hover:underline hover:underline-offset-4"
                        >
                          {site.phone.display}
                        </a>
                        <CopyButton
                          value={site.phone.display}
                          label="phone number"
                          className="text-linen/75 hover:bg-linen/10 hover:text-linen"
                        />
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col-reverse gap-4 border-t border-linen/20 pt-6 text-sm text-linen/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}. Operated by {site.operator}.
            </p>
            <BackToTopLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
