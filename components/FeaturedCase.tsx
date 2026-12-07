import Image from "next/image";
import { Trophy } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function FeaturedCase() {
  const { featuredCase } = siteContent;

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="bg-[#120A10] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#FF2E93]/45 bg-[#1C1018] p-6 shadow-[0_24px_60px_rgba(255,46,147,0.12)] sm:p-8 lg:p-12">
            {/* Trophy Header & Photo Row */}
            <div className="grid items-center gap-8 border-b border-white/10 pb-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FF2E93] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#120A10]">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{featuredCase.eyebrow}</span>
                  </div>
                  <span
                    aria-label="1st Place"
                    className="font-display text-outline-pink select-none text-5xl leading-none sm:text-6xl"
                  >
                    {featuredCase.rankDisplay}
                  </span>
                </div>

                <h2
                  id="case-study-heading"
                  className="font-display mt-4 text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl"
                >
                  {featuredCase.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#DFCAD6] sm:text-lg">
                  {featuredCase.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {featuredCase.prizeStats.map((prize) => (
                    <div
                      key={prize.label}
                      className="rounded-xl border border-[#FF2E93]/35 bg-[#120A10] px-4 py-2.5"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF2E93]">
                        {prize.label}
                      </p>
                      <p className="font-display mt-0.5 text-xl text-white sm:text-2xl">
                        {prize.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Championship Trophy Photo */}
              <div className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
                <div className="relative p-2">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-[#FF2E93]"
                  />
                  <div className="relative overflow-hidden rounded-2xl border-2 border-[#120A10] bg-[#120A10]">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={featuredCase.imageSrc}
                        alt={featuredCase.imageAlt}
                        fill
                        sizes="(max-width: 640px) 340px, (max-width: 1024px) 360px, 420px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[#FF2E93]/35 bg-[#120A10] px-3.5 py-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#FFE4F0]">
                        Grand Finale • JnU Central Auditorium
                      </span>
                      <span className="font-display text-lg text-[#FF2E93]">
                        CHAMPION
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Step Visual Progression */}
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2E93]">
                Competition Journey — 3 Rounds
              </p>

              <ol className="mt-4 grid gap-4 md:grid-cols-3">
                {featuredCase.rounds.map((round, index) => (
                  <li
                    key={round.step}
                    className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#120A10] p-5 transition-colors hover:border-[#FF2E93]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-3xl text-[#FF2E93]">
                          {round.step}
                        </span>
                        {index < featuredCase.rounds.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="hidden text-sm font-bold text-[#FF2E93]/70 md:inline"
                          >
                            →
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-white">
                        {round.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#DFCAD6]">
                        {round.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
