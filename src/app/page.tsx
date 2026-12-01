import { Beats } from "@/components/home/beats";
import { ContactSection } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { MinorWorks } from "@/components/home/minor-works";
import { ProfileSection } from "@/components/home/profile";
import { ProjectStack } from "@/components/home/project-stack";
import { TileRails } from "@/components/home/tile-rails";
import { SceneCounter } from "@/components/home/scene-counter";
import { SmoothScroll } from "@/components/home/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, profile } from "@/lib/site";

export default function Home() {
  const siteUrl = getSiteUrl();

  return (
    <main className="bg-paper text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          url: siteUrl,
          email: profile.email,
                    description: profile.summary,
          alumniOf: [
            {
              "@type": "CollegeOrUniversity",
              name: "IIM Sambalpur",
            },
            {
              "@type": "CollegeOrUniversity",
              name: "College of Engineering Muttathara",
            },
          ],
          knowsAbout: [
            "AI product development",
            "LLM evaluation",
            "Private banking",
            "Employee relations",
            "Marketplace vendor management",
            "Go-to-market strategy",
            "Next.js",
            "Python",
          ],
          sameAs: [profile.linkedin, profile.github],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: profile.name,
          url: siteUrl,
          description: profile.title,
          publisher: {
            "@type": "Person",
            name: profile.name,
          },
        }}
      />
      <SmoothScroll />
      <SceneCounter />
      <div className="relative z-10 rounded-b-[32px] bg-paper">
        <Hero />
        <Beats />
        <ProjectStack />
        <TileRails />
        <MinorWorks />
        <ProfileSection />
      </div>
      <ContactSection />
    </main>
  );
}
