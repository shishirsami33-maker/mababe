import { Download, MessageSquare } from "lucide-react";
import { siteContent } from "@/data/content";

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#FF2E93]/40 bg-[#120A10]/95 px-4 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteContent.hero.primaryCta.href}
          download
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FF2E93] px-4 text-sm font-bold text-[#120A10] transition-colors active:bg-[#ff4da3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download CV</span>
        </a>

        <a
          href={siteContent.hero.secondaryCta.href}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 bg-[#1C1018] px-4 text-sm font-bold text-white transition-colors active:border-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
        >
          <MessageSquare className="h-4 w-4 text-[#FF2E93]" aria-hidden="true" />
          <span>Let&apos;s Talk</span>
        </a>
      </div>
    </div>
  );
}
