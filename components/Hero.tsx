import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { siteContent } from "@/data/content";

export function Hero() {
  const { hero } = siteContent;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#120A10] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      {/* Subtle pink atmospheric glow (radial gradient, zero blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,46,147,0.22)_0%,transparent_70%)] sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF2E93]/40 bg-[#1C1018] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFE4F0]">
          <span
            className="h-2 w-2 rounded-full bg-[#FF2E93]"
            aria-hidden="true"
          />
          {hero.eyebrow}
        </p>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Giant Typographic Block */}
          <div className="lg:col-span-7">
            <h1 className="font-display leading-[0.88] tracking-tight">
              <span className="block text-[clamp(4.25rem,18vw,8.75rem)] text-white">
                {hero.firstName}
              </span>
              <span className="text-outline-pink block text-[clamp(4.25rem,18vw,8.75rem)]">
                {hero.lastName}
              </span>
            </h1>

            <div className="mt-5 space-y-3 sm:mt-6">
              <p className="max-w-xl text-xl font-bold leading-snug text-[#FFE4F0] sm:text-2xl lg:text-[1.65rem]">
                {hero.tagline}
              </p>
              <p className="max-w-xl text-sm font-medium leading-relaxed text-[#DFCAD6] sm:text-base">
                {hero.subline}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                download
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FF2E93] px-7 py-3 text-base font-bold text-[#120A10] shadow-[0_0_24px_rgba(255,46,147,0.32)] transition-transform hover:-translate-y-0.5 hover:bg-[#ff4da3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>{hero.primaryCta.label}</span>
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-transparent px-7 py-3 text-base font-bold text-white transition-colors hover:border-[#FF2E93] hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Cut-out / Duotone Pink Portrait Frame */}
          <div className="mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:col-span-5 lg:max-w-none">
            <div className="relative p-2 sm:p-3">
              {/* Offset Hot Pink Backdrop Block */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl bg-[#FF2E93] sm:translate-x-3.5 sm:translate-y-3.5"
              />

              {/* Portrait Cut-out Container */}
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#120A10] bg-[#B0125F]">
                <div className="relative aspect-[1152/1044] w-full">
                  <Image
                    src={hero.photoSrc}
                    alt={hero.photoAlt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 390px, 440px"
                    className="object-cover object-top grayscale contrast-125"
                  />
                  {/* Duotone Pink Tint Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#FF2E93]/45 mix-blend-screen"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120A10]/85 via-[#B0125F]/20 to-transparent mix-blend-multiply"
                  />
                </div>

                {/* Editorial Tag Overlay */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-[#FF2E93]/50 bg-[#120A10]/95 px-3.5 py-2.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93]">
                      Brand &amp; Growth
                    </p>
                    <p className="text-xs font-semibold text-white">
                      1st Place • Dacoit of Excellence 3.0
                    </p>
                  </div>
                  <span className="font-display text-2xl leading-none text-[#FF2E93]">
                    01
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
