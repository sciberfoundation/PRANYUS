import React from "react";
import {
  HeroSection,
  WhoWeAreSection,
  ProgramsSection,
  InstitutionsSection,
  ImpactSection,
  StoriesSection,
  YoungChangemakersSection,
  PartnersSection,
  LatestNewsSection,
  DonateSection,
} from "@/features/home/components";

export const metadata = {
  title: "PRANYUS | Pranam Narmada Yuva Sangh — Official Website",
  description:
    "Official website of Pranam Narmada Yuva Sangh (PRANYUS). Empowering rural and tribal communities in Madhya Pradesh across Health, Education, Environment, and Livelihood since 2014.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Video / Presentation */}
      <HeroSection />

      {/* 2. Who We Are */}
      <WhoWeAreSection />

      {/* 3. Our Programs (Health, Education, Environment, Livelihood) */}
      <ProgramsSection />

      {/* 4. Our Institutions (Swami Vivekanand Vidyarthi Bhavan) */}
      <InstitutionsSection />

      {/* 5. Our Impact (100% Verified Metrics) */}
      <ImpactSection />

      {/* 6. Stories of Change (Documented Case Stories) */}
      <StoriesSection />

      {/* 7. Young Changemakers (Youth Wings & Leadership) */}
      <YoungChangemakersSection />

      {/* 8. Partners & Supporters (Verified Institutional Alliances) */}
      <PartnersSection />

      {/* 9. Latest News (Verified Milestones & Campaigns) */}
      <LatestNewsSection />

      {/* 10. Donate Now (Prominent Giving Banner) */}
      <DonateSection />
    </div>
  );
}
