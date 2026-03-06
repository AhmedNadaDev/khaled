"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, { type SuiteCarouselSlide } from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface MixAndMatchSuitePageClientProps {
  dict: any;
  locale: string;
}

export default function MixAndMatchSuitePageClient({ dict, locale }: MixAndMatchSuitePageClientProps) {
  const slides: SuiteCarouselSlide[] = [
    {
      key: "jewelry",
      title: "Jewelry Mixing VTO",
      subtitle: "Perfect Jewelry Combinations",
      description: "Let users explore and combine jewelry pieces in real time",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: '/hub/mix-and-match/suite',
    },
    {
      key: "bags",
      title: "Bag Coordination VTO",
      description: "Match. Coordinate. Perfect style.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/798ebb3b649cc7a072f81e2061c5e7d2b90b4f24?width=516",
      link: '/hub/mix-and-match/suite',
    },
    {
      key: "hats",
      title: "Hat Styling VTO",
      description: "Style. Complete. Perfect look.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=516",
      link: '/hub/mix-and-match/suite',
    },
  ];

  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero 
        suiteName={dict.makeupSuites.mixAndMatchSuite.suiteName} 
        title={dict.makeupSuites.mixAndMatchSuite.title} 
        description={dict.makeupSuites.mixAndMatchSuite.subtitle} 
        image="/images/hero/hero-mnm-assesoris.png" 
        dict={dict} 
      />
      <SuiteCarousel 
        slidesProp={slides} 
        title={dict.makeupSuites.mixAndMatchSuite.carouselTitle} 
        description={dict.makeupSuites.mixAndMatchSuite.carouselDescription} 
      />
      <SuiteLines />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}

