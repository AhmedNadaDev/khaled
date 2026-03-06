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
      key: "facial-analysis",
      title: "Facial Analysis VTO",
      subtitle: "Perfect Face Analysis",
      description:
        "Let users analyze their facial features and get personalized insights in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/tech/face-analyser",
    },
    {
      key: "beauty-scoring",
      title: "Beauty Scoring VTO",
      description: "Score. Analyze. Perfect beauty.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/tech/face-analyser",
    },
    {
      key: "feature-detection",
      title: "Feature Detection VTO",
      description: "Detect. Enhance. Perfect features.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/tech/face-analyser",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Face Analyser"
        title="Everything Your Customers Need to Perfect Their Face Analysis"
        description="The Face Analyser Suite uses AI + AR to let customers analyze their facial features, get beauty scores, and receive personalized recommendations in real time via camera or uploads, creating a clean, interactive beauty experience that boosts confidence and trust."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Analysis. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, analyze, and love every facial feature and beauty aspect, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
