"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  const slides: SuiteCarouselSlide[] = [
    {
      key: "rings",
      title: "Ring Stacks VTO",
      subtitle: "Perfect Ring Combinations",
      description: "Let users explore and stack rings in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/hub/mix-and-match/hand",
    },
    {
      key: "watches",
      title: "Watch Styling VTO",
      description: "Style. Match. Perfect look.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/hub/mix-and-match/hand",
    },
    {
      key: "bracelets",
      title: "Bracelet Layering VTO",
      description: "Layer. Mix. Perfect style.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/hub/mix-and-match/hand",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Hand Mix-and-Match"
        title="Everything Your Customers Need to Perfect Their Hand Styling"
        description="The Hand Mix-and-Match Suite uses AI + AR to let customers try and combine rings, watches, bracelets, and nail art in real time via camera or uploads, creating a clean, interactive shopping experience that boosts sales and trust."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Hand Accessories. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, try, and love every combination and style, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
