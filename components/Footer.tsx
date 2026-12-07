import { siteContent } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#120A10] pb-24 pt-8 text-center text-sm text-[#DFCAD6] md:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p>{siteContent.footer.copyright}</p>
      </div>
    </footer>
  );
}
