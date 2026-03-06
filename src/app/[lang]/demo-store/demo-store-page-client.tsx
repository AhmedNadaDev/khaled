"use client";

import FeatureCard from "./FeatureCard";
import { Footer } from "@/components/templates/footer";
import { GATES_DATA } from "./data";
import NovaGatesNavbar from "@/components/nav/navbar";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DemoStorePageClientProps {
  dict: any;
  locale: string;
}

const DemoStorePageClient = ({ dict, locale }: DemoStorePageClientProps) => {
  const isAr = locale === "ar";
  const langKey = isAr ? "ar" : "en";
  
  // --- Data Definition ---
  const gates = [
    { en: "VTO Gate", ar: "بوابة التجربة الافتراضية" },
    { en: "AI Tech Gate", ar: "بوابة تقنيات الذكاء الاصطناعي" },
    { en: "AI Assistant Gate", ar: "بوابة المساعد الذكي" },
    { en: "AR Space Gate", ar: "بوابة الواقع المعزز" },
    { en: "Visualization Tech Gate", ar: "بوابة تقنيات التصور" },
  ];

  const gateSubTabs: Record<string, { en: string; ar: string }[]> = {
    "VTO Gate": [
      { en: "Make-up", ar: "مكياج" },
      { en: "Lenses", ar: "عدسات" },
      { en: "Hair", ar: "شعر" },
      { en: "Nails", ar: "أظافر" },
      { en: "Accessories", ar: "إكسسوارات" },
      { en: "Mix'nMatch", ar: "تنسيق" },
      { en: "Smart Mirror", ar: "مرآة ذكية" },
    ],
    "AI Tech Gate": [
      { en: "Face", ar: "الوجه" },
      { en: "Skin", ar: "البشرة" },
      { en: "Luxe Look", ar: "لوكس لوك" },
    ],
    "AI Assistant Gate": [{ en: "Assistant", ar: "المساعد" }],
    "AR Space Gate": [{ en: "Interior", ar: "التصميم الداخلي" }],
    "Visualization Tech Gate": [
      { en: "Product Visualization", ar: "تصور المنتج" },
    ],
  };

  // --- State ---
  const [activeGate, setActiveGate] = useState(gates[0]![langKey]);

  const activeGateEn =
    gates.find((g) => (isAr ? g.ar === activeGate : g.en === activeGate))?.en ||
    "VTO Gate";

  const currentSubTabsList = gateSubTabs[activeGateEn] || [];

  const [activeTab, setActiveTab] = useState(
    currentSubTabsList[0]?.[langKey] || "",
  );

  const activeTabEn =
    currentSubTabsList.find((t) =>
      isAr ? t.ar === activeTab : t.en === activeTab,
    )?.en || "";

  const gateData = (GATES_DATA as any)[activeGateEn] || {};
  const currentCategoryData = gateData[activeTabEn] || [];

  const [currentCards, setCurrentCards] = useState<number[]>(
    currentCategoryData.map(() => 0)
  );

  const setCurrentCardAt = (idx: number, value: number) => {
    setCurrentCards((prev) => {
      const newState = [...prev];
      newState[idx] = value;
      return newState;
    });
  };

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col bg-[#0d121f]"
    >
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* --- Hero Section --- */}
      <main className="relative flex min-h-[500px] w-full flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 h-full w-full bg-repeat opacity-50"
          style={{ backgroundImage: "url(/images/demo/demo-bg.png)" }}
        />
        <div className="relative z-10 mx-auto flex max-w-[966px] flex-col items-center gap-4 sm:gap-8 px-4 text-center">
          <h1
            className={`${
              isAr
                ? "bg-gradient-to-l font-sans"
                : "bg-gradient-to-r font-['Oxanium']"
            } from-[#4AFF35] via-[#18FEAD] to-[#02FEE4] bg-clip-text text-center text-[24px] sm:text-[48px] leading-[30px] sm:leading-[60px] font-semibold tracking-[-0.02em] text-transparent capitalize`}
          >
            {isAr
              ? "اختبر مستقبل التجارة الإلكترونية"
              : "Experience The Future Of E-Commerce"}
          </h1>
          <p
            className={`${
              isAr ? "font-sans" : "font-['Montserrat']"
            } text-[14px] leading-[20px] sm:text-[20px] sm:leading-[30px] font-medium text-white/70 sm:text-white`}
          >
            {isAr
              ? "ادخل إلى صالة العرض الافتراضية وشاهد تقنيات نوفا غيتس وهي تعمل. اكتشف التجارب التفاعلية، وعروض المنتجات الغامرة، والتوجيه المدعوم بالذكاء الاصطناعي، تمامًا كما سيفعل عملاؤك."
              : "Step into our virtual showroom and see NovaGates’ technologies in action. Explore interactive try-ons, immersive product views, and AI-powered guidance, just like your customers would."}
          </p>
        </div>
      </main>

      {/* --- Tabs & Grid Section --- */}
      <section className="relative z-10 py-4">
        <div
          className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-repeat opacity-10"
          style={{ backgroundImage: "url(/images/demo/particles.png)" }}
        />

        {/* --- Level 1: Gates Navigation --- */}
        <div className="relative z-10 hidden lg:flex flex-wrap justify-center gap-4 px-4 pt-12 pb-8">
          {gates.map((gateObj) => {
            const label = isAr ? gateObj.ar : gateObj.en;
            const isActive = activeGate === label;
            return (
              <button
                key={label}
                onClick={() => setActiveGate(label)}
                className={`rounded-[16px] p-6 text-2xl font-semibold transition-all ${
                  isAr ? "font-sans" : "font-['Montserrat']"
                } ${
                  isActive
                    ? "border-4 border-[#4AFF35] bg-[#4AFF35]/10 text-white shadow-[0_0_15px_rgba(74,255,53,0.3)]"
                    : "cursor-pointer text-gray-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* --- Level 2: Sub-Category Tabs --- */}
        <div className="relative z-10 mb-16 hidden lg:flex flex-wrap justify-center gap-8 px-4 pb-1">
          {currentSubTabsList?.map((tabObj) => {
            const label = isAr ? tabObj.ar : tabObj.en;
            const isActive = activeTab === label;
            return (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`relative pb-3 text-xl transition-all ${
                  isAr ? "font-sans" : "font-['Montserrat']"
                } ${
                  isActive
                    ? "font-semibold text-white"
                    : "cursor-pointer font-medium text-gray-500 hover:text-gray-300"
                }`}
              >
                {label}
                {isActive && (
                  <div
                    className={`absolute bottom-0 h-[3px] w-full rounded-t-sm shadow-[0_0_10px_#4AFF35] ${
                      isAr
                        ? "right-0 bg-gradient-to-l"
                        : "left-0 bg-gradient-to-r"
                    } from-[#4AFF35] to-[#02FEE4]`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* --- Mobile: Gates Navigation and Sub-Category Tabs --- */}
        <div className="relative z-10 mb-10 px-4 lg:hidden">
          <div
            className="
              flex gap-4 overflow-x-auto
              [-ms-overflow-style:none]
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {gates.map((gateObj) => {
              const gateLabel = isAr ? gateObj.ar : gateObj.en;
              const gateEn = gateObj.en;
              const subTabs = gateSubTabs[gateEn] || [];
              const isActive = activeGate === gateLabel;

              return (
                <div key={gateLabel} className="relative shrink-0">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      className={`
                        appearance-none bg-[#0d121f]
                        p-3 text-[20px] font-medium
                        flex items-center gap-2.5
                        outline-none border-b-[3px] cursor-pointer
                        ${
                          isActive
                            ? "[border-image:linear-gradient(90deg,#4AFF35_0%,#32FE6F_23%,#18FEAD_50%,#08FED5_70%,#02FEE4_80%)_1] text-[#FAFAFA]"
                            : "border-transparent text-[#FAFAFA80]"
                        }
                      `}
                    >
                      <span>{isActive ? activeTab : gateLabel}</span>
                      {/* <span>{gateLabel}</span> */}
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>

                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align={isAr ? "end" : "start"}
                      className="mt-2 w-auto max-h-80 overflow-auto 
                      flex flex-col gap-2
                      [-ms-overflow-style:none]
                      [scrollbar-width:none]
                      [&::-webkit-scrollbar]:hidden rounded-[8px] bg-white/5 py-2 backdrop-blur-md"
                    >
                      {/* Sub-tabs */}
                      {subTabs.map((tab) => {
                        const tabLabel = isAr ? tab.ar : tab.en;
                        const isTabActive = activeTab === tabLabel;
                        return (
                          <DropdownMenuItem
                            key={tabLabel}
                            className={`text-[16px] px-3 py-3 rounded-[8px] hover:bg-white/10! cursor-pointer
                                        ${isTabActive ? "bg-white/10" : ""}
                                      `}
                            onClick={() => {
                              setActiveGate(gateLabel);
                              setActiveTab(tabLabel);
                            }}
                          >
                            <span className={`w-full text-[#FAFAFA] ${isAr && 'text-end'}`}>{tabLabel}</span>
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- Level 3: Content List --- */}
        <div className="relative z-10 flex w-full flex-col gap-16 px-6 xl:px-20">
          {currentCategoryData.length > 0 ? (
            currentCategoryData.map((section: any, idx: number) => {
              const cardCount = section.cards.length;
              const currentCard = currentCards[idx];
              
              return (
                <div key={idx} className="flex flex-col gap-8">
                  <h2
                    className={`${
                      isAr ? "font-sans" : "font-['Oxanium']"
                    } text-[30px] leading-[38px] sm:leading-normal sm:text-[32px] font-bold text-white mx-auto sm:mx-0`}
                  >
                    {section.category[langKey]}
                  </h2>

                  <div className="hidden sm:flex w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-8 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#18FEAD]/20 [&::-webkit-scrollbar-thumb]:hover:bg-[#18FEAD] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-white/5">
                    {section.cards.map((card: any, cIdx: number) => (
                      <div
                        key={cIdx}
                        className={`w-full shrink-0 snap-start ${
                          cardCount <= 2
                            ? "lg:flex-1"
                            : "lg:w-[500px] lg:flex-none"
                        } `}
                      >
                        <FeatureCard
                          title={card.title[langKey]}
                          imgPath={card.imgPath}
                          // --- UPDATED: Pass path from data ---
                          path={card.path}
                          features={card.features.map((f: any) => ({
                            title: f.title[langKey],
                            desc: f.desc[langKey],
                          }))}
                          isAr={isAr}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="sm:hidden relative">
                    <div className="overflow-hidden">
                      <div
                        className="flex transition-transform duration-300 ease-in-out"
                        style={{
                          transform: `translateX(${locale === "en" ? `-${currentCard! * 100}` : `${currentCard! * 100}`}%)`,
                        }}
                      >
                        {section.cards.map((card: any, cIdx: number) => (
                          <div
                            key={cIdx}
                            className={`w-full shrink-0 snap-start ${
                              cardCount <= 2
                                ? "lg:flex-1"
                                : "lg:w-[500px] lg:flex-none"
                            } `}
                          >
                            <FeatureCard
                              title={card.title[langKey]}
                              imgPath={card.imgPath}
                              path={card.path}
                              features={card.features.map((f: any) => ({
                                title: f.title[langKey],
                                desc: f.desc[langKey],
                              }))}
                              isAr={isAr}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-center space-x-2">
                      {section.cards.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentCardAt(idx, index)}
                          className={`h-3 w-3 rounded-full transition-colors cursor-pointer ${
                            index === currentCard ? "bg-cyan-400" : "bg-white/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-20 text-center text-gray-500">
              {isAr
                ? `المحتوى لـ ${activeTab} تحت ${activeGate} قادم قريباً...`
                : `Content for ${activeTab} under ${activeGate} coming soon...`}
            </div>
          )}
        </div>
      </section>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default DemoStorePageClient;
