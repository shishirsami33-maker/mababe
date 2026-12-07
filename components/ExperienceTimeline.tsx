import { Sparkles } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function ExperienceTimeline() {
  const { experience } = siteContent;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-white py-16 text-[#120A10] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B0125F]">
            {experience.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="font-display mt-2 max-w-3xl text-4xl leading-[0.95] text-[#120A10] sm:text-5xl lg:text-6xl"
          >
            {experience.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#523B48] sm:text-lg">
            {experience.intro}
          </p>
        </Reveal>

        <div className="mt-12 space-y-12">
          {experience.groups.map((group) => (
            <Reveal key={group.id}>
              <div
                className={
                  group.featured
                    ? "rounded-3xl border-2 border-[#B0125F]/25 bg-[#FFE4F0]/65 p-5 sm:p-8"
                    : "rounded-3xl border border-[#120A10]/10 bg-white p-5 sm:p-8"
                }
              >
                <div className="mb-6 flex flex-col gap-2 border-b border-[#120A10]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#B0125F]">
                      {group.featured && (
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{group.eyebrow}</span>
                    </div>
                    <h3 className="font-display mt-1 text-3xl text-[#120A10] sm:text-4xl">
                      {group.title}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#523B48]">
                    {group.description}
                  </p>
                </div>

                {/* Mobile-first vertical timeline */}
                <ol className="relative space-y-6 border-l-2 border-[#FF2E93]/45 pl-5 sm:pl-7">
                  {group.items.map((item) => (
                    <li key={item.id} className="relative">
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#FF2E93] ring-2 ring-[#FF2E93]/30 sm:-left-[35px]"
                      />

                      <div className="rounded-2xl border border-[#120A10]/10 bg-white p-4 shadow-xs sm:p-5">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h4 className="text-base font-bold text-[#120A10] sm:text-lg">
                              {item.organization}
                            </h4>
                            <p className="mt-0.5 text-sm font-semibold text-[#B0125F]">
                              {item.role}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                            {item.badge && (
                              <span className="inline-flex items-center rounded-full bg-[#FFE4F0] px-2.5 py-0.5 text-xs font-bold text-[#B0125F]">
                                {item.badge}
                              </span>
                            )}
                            <span className="inline-flex items-center rounded-full bg-[#120A10]/5 px-3 py-0.5 text-xs font-semibold text-[#523B48]">
                              {item.period}
                            </span>
                          </div>
                        </div>

                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#523B48]">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2E93]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
