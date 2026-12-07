import { BrandMarquee } from "@/components/BrandMarquee";
import { ContactSection } from "@/components/ContactSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { FeaturedCase } from "@/components/FeaturedCase";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <BrandMarquee />
        <FeaturedCase />
        <ExperienceTimeline />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
