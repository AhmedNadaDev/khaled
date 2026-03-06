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
      key: "look-book-creation",
      title: "Look Book Creation VTO",
      subtitle: "Perfect Look Book",
      description:
        "Let users create personalized look books and style collections in real time",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: "/gate/ai-tech/luxe/look-book-suite",
    },
    {
      key: "style-curation",
      title: "Style Curation VTO",
      description: "Curate. Organize. Perfect style.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: "/gate/ai-tech/luxe/look-book-suite",
    },
    {
      key: "fashion-inspiration",
      title: "Fashion Inspiration VTO",
      description: "Inspire. Create. Perfect looks.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: "/gate/ai-tech/luxe/look-book-suite",
    },
  ];

  return (
    <div className="bg-nova-dark text-nova-text-light min-h-screen">
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <SuiteHero
        suiteName="Look Book Suite"
        title="Everything Your Customers Need to Perfect Their Look Book Creation"
        description="The Look Book Suite uses AI + AR to let customers create personalized look books, curate style collections, and organize fashion inspiration in real time via camera or uploads, creating a clean, interactive style experience that boosts creativity and personal expression."
        image="/images/hub/1.gif"
        dict={defaultTechLaunchDict}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Creation. Zero Guesswork."
        description="AI, AR, VR & VTO tools to explore, create, and love every style look and fashion aspect, no inspiration needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
