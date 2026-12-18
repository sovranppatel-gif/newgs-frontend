import { Globe2, Mail, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";

export default function ContactSection({ defaultService = "", defaultEngagement = "" }) {
  return (
    <section
      id="enquiry-form"
      data-nav-section="/contact"
      className="bg-offwhite py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column Info */}
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Project Enquiry"
              title="Start a Conversation With Our Engineering Team."
              description="Share your goals, timeline, and budget range. We respond with practical engineering perspectives and next steps."
            />

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3.5 rounded-[3px] border border-line bg-white p-4 transition-colors hover:border-navy/25"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-navy text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    Official Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-navy">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-start gap-3.5 rounded-[3px] border border-line bg-white p-4 transition-colors hover:border-navy/25"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-navy text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    Business Phone
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-navy">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-[3px] border border-line bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-offwhite text-magenta">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    International Delivery
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal">
                    India-based engineering serving USA, UK, Canada, Australia,
                    UAE, Europe &amp; Singapore.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-[3px] border border-line bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-offwhite text-magenta">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    Confidentiality
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal">
                    Mutual NDAs available before reviewing proprietary product
                    documentation or source code.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-8">
            <ContactForm
              defaultService={defaultService}
              defaultEngagement={defaultEngagement}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
