"use client";

import AROverview from "@/components/templates/ar-overview";
import ArGateNewHero from "@/components/templates/ar-gate-new-hero";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ArDecorPageClientProps {
  dict: any;
  locale: string;
}

const ArDecorPageClient = ({ dict, locale }: ArDecorPageClientProps) => {
  const isRTL = locale === "ar";
  const suiteText = isRTL ? "جناح" : "Suite";
  const suiteName = "AR Decor";
  const title = "Design your space with AR decor visualization";
  const description =
    "Experiment with decorative items, plants, and accessories in your space using AR. Create your perfect interior design before buying.";
  const image = "/images/gate/ar-home/ar-decor-hero.png";

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#0D0306] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="absolute inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      <ArGateNewHero
        suiteName={suiteName}
        suiteText={suiteText}
        title={title}
        description={description}
        image={image}
        dict={dict}
        isRTL={isRTL}
      />

      <AROverview
        title=" Overview Of The AR Decor"
        whatIsTitle="What is AR Decor?"
        whatIsContent="AR Decor is an augmented reality shopping solution that lets customers preview home décor items in their actual spaces before buying. By blending digital products with real environments, it helps shoppers make confident choices while giving brands a powerful tool to boost engagement, reduce returns, and increase sales"
        whyMatterTitle="Why Does It Matter?"
        whyMatterContent="Choosing the right ar decor can be challenging without seeing it in your actual space. AR decor eliminates guesswork by showing exactly how items will look on your walls, helping customers make confident purchasing decisions. This reduces returns, enhances satisfaction, and creates a more engaging shopping experience that combines digital convenience with visualization accuracy."
      />

      <TechFeatures
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
        title="FEATURES"
        customTitleBackground="linear-gradient(90deg, #140408 0%, #8C2041 51.38%, #140408 100%)"
      />

      <TechBenefits
        showphoto={true}
        customTitleBackground="linear-gradient(90deg, #140408 0%, #8C2041 51.38%, #140408 100%)"
        image="/images/gate/ar-home/ar-decor-benefit.png"
        dict={dict}
        locale={locale}
      />
      <TechCTA techName="AR Decor" dict={dict} locale={locale} />
      <TechLaunchSection
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة الفضاء AR؟"
            : "Are You Ready To Launch AR Space Gate?"
        }
        dict={dict}
        locale={locale}
        accentColor="#C2406B"
        customBg="#0d0306"
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ArDecorPageClient;
