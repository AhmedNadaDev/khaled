"use client";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import type { Locale } from "@/i18n-config";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import ProductVertualizationHero from "../../sections/ProductVertualizationHero";
import PurpleStatistic from "@/components/templates/purple-statistic";
import ProductVisualizationSuiteLines from "@/components/templates/product-visualization-suite-lines";
import AngleDetailSection from "@/components/templates/angle-detail.section";
import { getDictionary } from "@/dictionaries/dictionaries";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function Page(props: PageProps) {
  const { lang } = await props.params;
  const locale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(locale);
  const isRTL = locale === "ar";
  
  return (
    <div className="text-nova-text-light min-h-screen bg-[#0D0009]">
      {/* <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div> */}
      <ProductVertualizationHero
        suiteName="ProductVisualizationSuite"
        imageUrl={
          "/images/gate/visualization/product-visualization-suite/productV1.png"
        }
        gateName={locale === "en" ? "Product Visualization " : " تصور المنتج"}
        vto={locale === "en" ? "Suite" : "مجموعة"}
        title={
          locale === "en"
            ? "Sell More by Letting Customers Experience More"
            : "بيع المزيد من خلال السماح للعملاء بتجربة المزيد"
        }
        description={
          locale === "en"
            ? "Allow customers to explore your products from every angle, understand texture, scale, and materials, making purchase decisions faster and more confident."
            : "اسمح للعملاء باستكشاف منتجاتك من كل زاوية، وفهم الملمس، والمقياس، والمواد، مما يجعل قرارات الشراء أسرع وأكثر ثقة."
        }
        dict={dict}
        locale={locale}
      />
      <AngleDetailSection
    locale={locale}
      />
      <ProductVisualizationSuiteLines />
      <PurpleStatistic dict={defaultTechLaunchDict} locale={locale} />
      <TechLaunchSection
        customBg="0C111D"
        accentColor="#FF3EE7"
        title="Are You Ready To Launch Visualization Tech Gate?"
        subtitle="SDKs and plugins for smooth integration in websites  & mobile applications whether you’re running an online store or a mobile app,  we’ve got you covered."
        dict={defaultTechLaunchDict}
        locale={locale}
        withStars={false}
      />
      <Footer dict={defaultTechLaunchDict} locale={locale} />
    </div>
  );
}
