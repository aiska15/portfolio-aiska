import { NavigationProvider } from "@/components/navigation/navigation-context";
import { SiteHeader } from "@/components/navigation/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { BackgroundSection } from "@/components/sections/background-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SkillsSection } from "@/components/sections/skills-section";

export default function HomePage() {
  return (
    <NavigationProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-navy-950 text-silver-200">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,55,69,0.28)_0%,rgba(17,33,45,0.12)_50%,transparent_75%)] blur-3xl" />
          <div className="absolute top-[55%] -right-40 h-[30rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(74,92,106,0.16)_0%,rgba(37,55,69,0.08)_50%,transparent_75%)] blur-3xl" />
        </div>

        <SiteHeader />
        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <BackgroundSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </NavigationProvider>
  );
}
