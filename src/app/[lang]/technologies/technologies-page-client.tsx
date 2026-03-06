"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HeroSection from "./section/HeroSection";
import HowItWorkSection from "./section/HowItWorkSection";

interface technologiesPageClientProps {
  dict: any;
  locale: string;
}

export default function technologiesPageClient({
  dict,
  locale,
}: technologiesPageClientProps) {
  const isRTL = locale === "ar";
  
  return (
    <div
      className="text-nova-text-light min-h-screen bg-[#3D3D3D]"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <NovaGatesNavbar
        dict={dict}
        locale={locale}
        navClassName="bg-transparent"
      />
      <HeroSection
        imageUrl=""
        title={dict.technologies.hero.title}
        subTitle={dict.technologies.hero.description}
        tryDemoUrl=""
        viewTechnologyUrl=""
        tryDemo={dict.technologies.hero.tryDemo}
        viewTechnology={dict.technologies.hero.viewTechnology}
        locale={locale}
      />
      <HowItWorkSection
        dict={dict}
        locale={locale}
        title={dict.technologies.howItWorks.title}
        content={dict.technologies.howItWorks.steps}
        contentDisplay={dict.technologies.howItWorks.display}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
