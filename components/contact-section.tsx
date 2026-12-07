import GuidedContactForm from "@/components/contact/guided-contact-form";
import { CopyButton } from "@/components/copy-button";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-linen text-onyx" data-print="hide">
      <div className="page-x grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <h2 id="contact-title" className="font-heading text-title font-medium">
            Plan your visit
          </h2>
          <p className="mt-2 font-script text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-tight text-espresso">
            We will keep a table for you
          </p>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-ink-muted">
            Book a table, plan a group meal or ask us about a dish. Tell us what you need and our team
            will call or write back.
          </p>

          <dl className="mt-10 divide-y divide-border border-y border-border">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-5">
              <dt className="label-caps w-full text-ink-muted">Phone</dt>
              <dd className="flex w-full items-center justify-between gap-4">
                <a href={site.phone.href} className="font-heading text-2xl tabular-nums underline-offset-4 hover:underline">
                  {site.phone.display}
                </a>
                <CopyButton value={site.phone.display} label="phone number" className="text-ink-muted hover:bg-pale-oak/60 hover:text-onyx" />
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-5">
              <dt className="label-caps w-full text-ink-muted">Address</dt>
              <dd className="flex w-full items-center justify-between gap-4">
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="leading-snug underline-offset-4 hover:underline"
                >
                  {site.address.full}
                </a>
                <CopyButton value={site.address.full} label="address" className="text-ink-muted hover:bg-pale-oak/60 hover:text-onyx" />
              </dd>
            </div>
            <div className="py-5">
              <dt className="label-caps text-ink-muted">Hours</dt>
              <dd className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <p key={h.service} className="flex flex-col sm:flex-row sm:justify-between sm:gap-x-4">
                    <span>
                      {h.days}, {h.service.toLowerCase()}
                    </span>
                    <span className="tabular-nums text-ink-muted">{h.time}</span>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0">
          <GuidedContactForm />
        </div>
      </div>
    </section>
  );
}
