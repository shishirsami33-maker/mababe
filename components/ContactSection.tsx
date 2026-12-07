import { ArrowUpRight, Download, Mail } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function ContactSection() {
  const { contact } = siteContent;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#120A10] py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,147,0.22)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#FF2E93]/45 bg-[#1C1018] p-6 sm:p-10 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2E93]">
              {contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-3 max-w-3xl text-5xl leading-[0.9] text-white sm:text-6xl lg:text-7xl"
            >
              {contact.headline}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DFCAD6] sm:text-lg">
              {contact.subcopy}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FF2E93] px-7 py-3 text-base font-bold text-[#120A10] transition-transform hover:-translate-y-0.5 hover:bg-[#ff4da3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>

              <a
                href={contact.cvHref}
                download
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-[#120A10] px-7 py-3 text-base font-bold text-white transition-colors hover:border-[#FF2E93] hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#120A10] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF2E93] hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#120A10] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF2E93] hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
