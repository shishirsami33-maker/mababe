import { siteContent } from "@/data/content";

export function BrandMarquee() {
  const brands = siteContent.marqueeBrands;

  return (
    <section
      aria-label="Brands and organizations worked with"
      className="marquee-wrapper overflow-hidden border-y border-[#B0125F]/20 bg-[#FFE4F0] py-4"
    >
      <div className="marquee-track items-center">
        {brands.map((brand) => (
          <div
            key={brand}
            className="flex shrink-0 items-center gap-6 px-4 sm:gap-8 sm:px-6"
          >
            <span className="font-display text-xl tracking-wide text-[#120A10] sm:text-2xl">
              {brand}
            </span>
            <span
              className="h-2 w-2 rotate-45 bg-[#B0125F]"
              aria-hidden="true"
            />
          </div>
        ))}

        {/* Duplicate set for seamless infinite scroll */}
        {brands.map((brand) => (
          <div
            key={`${brand}-duplicate`}
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 px-4 sm:gap-8 sm:px-6"
          >
            <span className="font-display text-xl tracking-wide text-[#120A10] sm:text-2xl">
              {brand}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[#B0125F]" />
          </div>
        ))}
      </div>
    </section>
  );
}
