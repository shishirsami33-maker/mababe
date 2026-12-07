import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#120A10] py-14 text-white sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2E93]">
                Core Capabilities
              </p>
              <h2
                id="skills-heading"
                className="font-display mt-1 text-4xl text-white sm:text-5xl"
              >
                Skills Built in the Field
              </h2>
            </div>
            <p className="text-sm text-[#DFCAD6]">
              Strategy, storytelling, and execution.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {siteContent.skills.map((skill, index) => (
              <li
                key={skill}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#FF2E93]/55 bg-[#1C1018] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#FF2E93] hover:bg-[#FF2E93] hover:text-[#120A10] sm:text-base"
              >
                <span className="font-mono text-xs text-[#FF2E93] group-hover:text-[#120A10]">
                  0{index + 1}
                </span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
