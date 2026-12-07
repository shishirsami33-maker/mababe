import { Award, GraduationCap, Languages } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="bg-white py-16 text-[#120A10] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B0125F]">
            Credentials &amp; Foundation
          </p>
          <h2
            id="credentials-heading"
            className="font-display mt-1 text-4xl text-[#120A10] sm:text-5xl"
          >
            Certifications, Languages &amp; Education
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Certifications */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-[#120A10]/10 bg-[#FFE4F0]/55 p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0125F] text-white">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl text-[#120A10] sm:text-3xl">
                  Certifications
                </h3>
              </div>

              <ul className="mt-6 space-y-3">
                {siteContent.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-2xl border border-[#B0125F]/15 bg-white px-4 py-3.5"
                  >
                    <p className="text-sm font-bold text-[#120A10] sm:text-base">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#B0125F]">
                      {cert.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Education & Languages */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="rounded-3xl border border-[#120A10]/10 bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#120A10] text-[#FF2E93]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl text-[#120A10] sm:text-3xl">
                    Education
                  </h3>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-1">
                  {siteContent.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col justify-between gap-1 rounded-2xl border border-[#120A10]/10 bg-[#FFE4F0]/30 px-4 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#120A10] sm:text-base">
                          {edu.degree}
                        </p>
                        <p className="text-sm font-medium text-[#523B48]">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-bold text-[#B0125F]">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-[#120A10]/10 bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2E93] text-[#120A10]">
                    <Languages className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl text-[#120A10] sm:text-3xl">
                    Languages
                  </h3>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {siteContent.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-2xl border border-[#120A10]/10 bg-[#FFE4F0]/45 p-4"
                    >
                      <p className="font-display text-2xl text-[#120A10]">
                        {lang.name}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#B0125F]">
                        {lang.proficiency}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
