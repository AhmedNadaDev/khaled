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
      key: "glam-analysis",
      title: "AI Glam Analysis VTO",
      subtitle: "Perfect Beauty Guidance",
      description:
        "Let users get personalized glam recommendations based on their features and preferences in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/gate/ai-assistant/ai-glam-assistant-suite",
    },
    {
      key: "makeup-tutorials",
      title: "AI Makeup Tutorials VTO",
      description: "Learn. Apply. Perfect glam.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/gate/ai-assistant/ai-glam-assistant-suite",
    },
    {
      key: "style-matching",
      title: "AI Style Matching VTO",
      description: "Match. Enhance. Perfect look.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/gate/ai-assistant/ai-glam-assistant-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="AI Glam Assistant"
        title="Everything Your Customers Need to Perfect Their Beauty Routine"
        description="The AI Glam Assistant Suite uses AI + AR to let customers get personalized beauty guidance, makeup tutorials, and style recommendations in real time via camera or uploads, creating a clean, interactive beauty experience that boosts confidence and trust."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Beauty. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, try, and love every glam style and technique, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
