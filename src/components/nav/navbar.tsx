"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import AnimatedLogo from "../AnimatedLogo";
import GradientButton from "../button/gradient-button";
import { Languages } from "lucide-react";
import Link from "next/link";

// CSS untuk animasi fadeIn dan scrollbar
const fadeInStyles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeIn {
    animation: fadeIn 0.3s ease-out;
  }

  .dropdown-scroll::-webkit-scrollbar {
    width: 6px;
  }

  .dropdown-scroll::-webkit-scrollbar-track {
    background: transparent;
  }

  .dropdown-scroll::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  .dropdown-scroll::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  .dropdown-scroll {
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
  }
`;

interface NovaGatesNavbarProps {
  dict: any;
  locale: string;
  navClassName?: string;
}

// ------- Helpers -------
const LOCALE_RE = /^\/[a-z]{2}(?=\/|$)/;
const stripLocale = (p: string) => (p || "").replace(LOCALE_RE, "") || "/";

const normalizeNavItems = (items: any[] = [], locale: string) =>
  items.map((it) => {
    const base = stripLocale(it.href || "/");
    const href = `/${locale}${base === "/" ? "" : base}`;
    return { ...it, href };
  });

const NovaGatesNavbar = ({
  dict,
  locale,
  navClassName,
}: NovaGatesNavbarProps) => {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveSubmenu, setMobileActiveSubmenu] = useState<string | null>(
    null,
  );
  const [nestedActiveSubmenu, setNestedActiveSubmenu] = useState<string | null>(
    null,
  );
  const [packagesNestedActiveSubmenu, setPackagesNestedActiveSubmenu] =
    useState<string | null>(null);
  const [deepNestedActiveSubmenu, setDeepNestedActiveSubmenu] = useState<
    string | null
  >(null);
  const [deepestNestedActiveSubmenu, setDeepestNestedActiveSubmenu] = useState<
    string | null
  >(null);
  const [currentLang, setCurrentLang] = useState<string>("en");

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Helper function untuk mapping item links
  const getItemLink = (itemName: string, suiteName: string) => {
    // Helper to format the URL: /pricing?type=NameWithoutSpaces
    const formatUrl = (name: string) =>
      `/pricing?type=${name.replace(/\s+/g, "")}`;

    // --- VTO Tech Gate items ---

    if (suiteName === "Lips Suite") {
      if (
        itemName.includes("Lip Shade") ||
        itemName.includes("Lip Contour") ||
        itemName.includes("Lip Plump")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Eyes Suite") {
      if (
        itemName.includes("Eyebrow") ||
        itemName.includes("Eyeshadow") ||
        itemName.includes("Eyeliner") ||
        itemName.includes("Mascara") ||
        itemName.includes("Lashes")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Face Suite") {
      if (
        itemName.includes("Foundation") ||
        itemName.includes("Concealer") ||
        itemName.includes("Blusher") ||
        itemName.includes("Contour") ||
        itemName.includes("Highlighter") ||
        itemName.includes("Bronzer")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    // Accessories Logic
    if (suiteName === "Head Accessories Suite") return formatUrl(suiteName);
    if (suiteName === "Face Accessories Suite") return formatUrl(suiteName);
    if (suiteName === "Hand Accessories Suite") return formatUrl(suiteName);

    if (suiteName === "Neck Accessories Suite") {
      if (
        itemName.includes("Necklaces") ||
        itemName.includes("Chokers") ||
        itemName.includes("Pendants") ||
        itemName.includes("Scarves")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Smart Mirror Glam Hub") {
      if (
        itemName.includes("Lips") ||
        itemName.includes("Face") ||
        itemName.includes("Eyes") ||
        itemName.includes("Lenses") ||
        itemName.includes("Hair")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    // --- AI Tech Gate items ---

    if (suiteName === "Skin Insight Suite") {
      if (
        itemName.includes("AI Skin Analysis") ||
        itemName.includes("AI Skin Tone Finder") ||
        itemName.includes("AI Skin Simulation")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Face Analyzer Suite") {
      if (
        itemName.includes("AI Face Match") ||
        itemName.includes("AI Face Stylist") ||
        itemName.includes("AI Face Look") ||
        itemName.includes("AI Face Aroma")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Personality Finder Suite") {
      if (
        itemName.includes("AI Persona Glow") ||
        itemName.includes("AI Persona Style") ||
        itemName.includes("AI Persona Look") ||
        itemName.includes("AI Persona Essence")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Style ScannerTech Suite") {
      if (
        itemName.includes("Find The Look Makeup") ||
        itemName.includes("Find The Look Accessories")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    if (suiteName === "Look Book Suite") {
      if (
        itemName.includes("Shop The Look Makeup") ||
        itemName.includes("Shop The Look Accessories")
      ) {
        return formatUrl(itemName);
      }
      return formatUrl(suiteName);
    }

    // Default fallback if no suite matches
    return "/pricing";
  };

  // halaman khusus (aware locale)
  const isAuthPage = /\/auth(?:\/|$)/.test(pathname);
  const isPaymentPage = /\/payment(?:\/|$)/.test(pathname);

  // --- Language from pathname ---
  useEffect(() => {
    const lang = pathname.split("/")[1];
    if (lang === "ar" || lang === "en") setCurrentLang(lang);
    else setCurrentLang("en");
  }, [pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((v) => !v);
    setMobileActiveSubmenu(null);
    setNestedActiveSubmenu(null);
    setPackagesNestedActiveSubmenu(null);
    setDeepNestedActiveSubmenu(null);
    setDeepestNestedActiveSubmenu(null);
  };

  const toggleMobileSubmenu = (menuHref: string) => {
    const key = stripLocale(menuHref); // gunakan base path: "/ai-tools", dst.

    // Jika membuka submenu yang berbeda, tutup yang lain
    if (mobileActiveSubmenu !== key) {
      setMobileActiveSubmenu(key);
    } else {
      setMobileActiveSubmenu(null);
    }
  };

  const toggleNestedSubmenu = (submenuKey: string) => {
    // Untuk submenu nested (gate di dalam tools), gunakan state terpisah
    if (nestedActiveSubmenu !== submenuKey) {
      setNestedActiveSubmenu(submenuKey);
    } else {
      setNestedActiveSubmenu(null);
    }
  };

  const togglePackagesNestedSubmenu = (submenuKey: string) => {
    // Untuk submenu nested di packages, gunakan state terpisah
    if (packagesNestedActiveSubmenu !== submenuKey) {
      setPackagesNestedActiveSubmenu(submenuKey);
    } else {
      setPackagesNestedActiveSubmenu(null);
    }
  };

  const toggleDeepNestedSubmenu = (submenuKey: string) => {
    // Untuk submenu level 3 (hub di dalam gate)
    if (deepNestedActiveSubmenu !== submenuKey) {
      setDeepNestedActiveSubmenu(submenuKey);
    } else {
      setDeepNestedActiveSubmenu(null);
    }
  };

  const toggleDeepestNestedSubmenu = (submenuKey: string) => {
    // Untuk submenu level 4 (suite di dalam hub)
    if (deepestNestedActiveSubmenu !== submenuKey) {
      setDeepestNestedActiveSubmenu(submenuKey);
    } else {
      setDeepestNestedActiveSubmenu(null);
    }
  };

  const toggleLanguage = () => {
    const newLang = currentLang === "en" ? "ar" : "en";
    const currentPath = pathname.replace(LOCALE_RE, ""); // hapus prefix locale lama
    const newPath = `/${newLang}${currentPath || ""}`;
    router.push(newPath);
  };

  const handleMouseEnter = (href: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(stripLocale(href));
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // -------- navItems (normalized to current locale) --------
  const navItems = useMemo(() => {
    const hasDict =
      Array.isArray(dict?.navbar?.navItems) && dict.navbar.navItems.length > 0;
    const base = hasDict
      ? normalizeNavItems(dict.navbar.navItems, locale)
      : [
          {
            href: `/${locale}/ar-tools`,
            label: locale === "ar" ? "أدوات الواقع المعزز" : "AR Tools",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/ai-tools`,
            label: locale === "ar" ? "أدوات الذكاء الاصطناعي" : "AI Tools",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/services`,
            label: locale === "ar" ? "الخدمات" : "Services",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/solutions`,
            label: locale === "ar" ? "الحلول" : "Solutions",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/technologies`,
            label: locale === "ar" ? "التقنيات" : "Technologies",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/about`,
            label: locale === "ar" ? "من نحن" : "About Us",
          },
          {
            href: `/${locale}/packages`,
            label: locale === "ar" ? "الحزم" : "Packages",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/demo-store`,
            label: locale === "ar" ? "متجر العرض التوضيحي" : "Demo store",
            isGradientText: true,
          },
          // Language item is used by the mobile menu only; desktop list filters out href "#"
          {
            href: "#",
            label: locale === "ar" ? "اللغة" : "Language",
            hasSubmenu: true,
          },
          {
            href: `/${locale}/auth`,
            label: locale === "ar" ? "تسجيل الدخول" : "Login",
          },
        ];
    return base;
  }, [dict, locale]);

  // -------- AI Tools data (from dict) --------
  const createAIToolsData = () => {
    const aiData = dict?.navbar?.aiToolsData;
    if (!aiData) return {};

    return {
      "AI Tech Gate": {
        icon: (
          <img
            src="/images/gate/vto/Local iconset (1).png"
            alt={aiData.aiTechGate?.title || "AI Tech Gate"}
            className="h-4 w-4 object-contain"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
            }}
          />
        ),
        title: aiData.aiTechGate?.title || "AI Tech Gate",
        description:
          aiData.aiTechGate?.description ||
          "AI Technology Solutions | Advanced AI Features | Smart AI Tools",
        isGroup: true,
        suites: (aiData.aiTechGate?.suites || []).map(
          (suite: any, index: number) => {
            const getSuiteImage = (suite: any) => {
              return (
                suite.image ||
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=200&fit=crop"
              );
            };

            const getSuiteLink = (suiteName: string) => {
              // link tanpa locale → tambahkan saat render dengan <Link href>
              switch (suiteName) {
                case "Skin Hub":
                  return "/tech/skin-insight";
                case "Face Hub":
                  return "/tech/face-analyzer";
                case "Luxe Look":
                  return "/tech/luxe-look";
                case "Voice Command Nav":
                  return "/tech/voice-commands";
                default:
                  return "/tech/skin-insight";
              }
            };

            return {
              name: suite.name,
              image: getSuiteImage(suite),
              items: suite.items || [],
              link: suite.link || getSuiteLink(suite.name),
              subSuites:
                suite.subSuites?.map((subSuite: any, subIndex: number) => {
                  const getSubSuiteImage = (subSuite: any) => {
                    return (
                      subSuite.image ||
                      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop"
                    );
                  };

                  return {
                    name: subSuite.name,
                    image: getSubSuiteImage(subSuite),
                    items: subSuite.items || [],
                    link: subSuite.link,
                  };
                }) || [],
            };
          },
        ),
        link: "/tech",
      },
      "AI Assistant Gate": {
        icon: (
          <img
            src="/images/gate/vto/Local iconset (2).png"
            alt={aiData.aiAssistantGate?.title || "AI Assistant Gate"}
            className="h-4 w-4 object-contain"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
            }}
          />
        ),
        title: aiData.aiAssistantGate?.title || "AI Assistant Gate",
        description:
          aiData.aiAssistantGate?.description ||
          "AI Assistant Solutions | Smart AI Helpers | Intelligent AI Support",
        isGroup: true,
        suites: (aiData.aiAssistantGate?.suites || []).map((suite: any) => ({
          name: suite.name,
          image:
            suite.image ||
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
          items: suite.items || [],
          link: suite.link || "/hub/ai-assistant/glam",
          subSuites:
            suite.subSuites?.map((subSuite: any) => ({
              name: subSuite.name,
              image:
                subSuite.image ||
                "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
              items: subSuite.items || [],
              link: subSuite.link,
            })) || [],
        })),
        link: "/hub/ai-assistant",
      },
    };
  };

  // Ai tools links
  const routeMap: Record<string, string> = {
    // Skin Hub
    "AI Skin Analysis": "/gate/ai-tech/skin/skin-analysis",
    "AI Skin Tone Finder": "/gate/ai-tech/skin/skin-tone-finder",
    "AI Skin Simulation": "/gate/ai-tech/skin/skin-simulation",

    // Face Hub
    "AI Face Match": "/gate/ai-tech/face/face-match",
    "AI Face Stylist": "/gate/ai-tech/face/face-stylist",
    "AI Face Aroma": "/gate/ai-tech/face/face-aroma",
    "AI Face Look": "/gate/ai-tech/face/face-lookbook",

    // persona Hub
    "AI Persona Glow (Makeup)": "/gate/ai-tech/persona/persona-glow",
    "AI Persona Style (Accessories)": "/gate/ai-tech/persona/persona-style",
    "AI Persona Essence (Perfumes)":
      "/gate/ai-tech/face/persona/persona-essence",

    // Luxe Look Hub
    "Shop The Look Makeup": "/gate/ai-tech/find-the-look-makeup",
    "Shop The Look Accessories": "/gate/ai-tech/find-the-look-accessories",
    "Find The Look Makeup": "/gate/ai-tech/find-the-look-makeup",
    "Find The Look Accessories": "/gate/ai-tech/find-the-look-accessories",

    // AI Glam Assistant
    "AI Makeup Assistant": "/gate/ai-assistant/makeup-assistant",
    "AI Skincare Assistant": "/gate/ai-assistant/skincare-assistant",
    "AI Makeup & Skincare Assistant":
      "/gate/ai-assistant/makeup-and-skincare-assistant",
    "AI Perfumes Assistant": "/gate/ai-assistant/perfume-assistant",
  };

  const aiToolsData: any = useMemo(createAIToolsData, [dict]);

  // -------- AR Tools data (from dict) --------
  const createARToolsData = () => {
    const arToolsDataFromDict = dict?.navbar?.arToolsData || {};
    const transformedData: any = {};

    Object.keys(arToolsDataFromDict).forEach((key) => {
      const data = arToolsDataFromDict[key];
      transformedData[data.title] = {
        icon: (
          <img
            src={data.icon}
            alt={data.title}
            className="h-4 w-4 object-contain"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
            }}
          />
        ),
        title: data.title,
        description: data.description,
        isGroup: data.isGroup,
        suites: data.suites || [],
        link: data.link,
      };
    });

    return transformedData;
  };

  const arToolsData: any = useMemo(createARToolsData, [dict]);

  // --- Selected hubs (default first suite) ---
  const getFirstSuiteName = () => {
    const firstGroup = Object.values(aiToolsData as any)[0] as any;
    if (firstGroup?.suites?.[0]?.name) return firstGroup.suites[0].name;
    return "Skin Hub";
  };

  const getFirstARSuiteName = () => {
    const firstGroup = Object.values(arToolsData as any)[0] as any;
    if (firstGroup?.suites?.[0]?.name) return firstGroup.suites[0].name;
    return "Makeup Hub";
  };

  const [selectedHub, setSelectedHub] = useState<string>(getFirstSuiteName());
  const [selectedARHub, setSelectedARHub] = useState<string>(
    getFirstARSuiteName(),
  );

  useEffect(() => {
    setSelectedHub(getFirstSuiteName());
  }, [dict]); // re-evaluate when dict changes (language switch)

  useEffect(() => {
    setSelectedARHub(getFirstARSuiteName());
  }, [dict]);

  // --- Mobile submenus (from dict) ---
  const mobileSubmenus = {
    "/ai-tools": dict?.navbar?.mobileSubmenus?.aiTools || [],
    "/ar-tools": dict?.navbar?.mobileSubmenus?.arTools || [],
    "/services": dict?.navbar?.mobileSubmenus?.services || [],
    "/technologies": dict?.navbar?.mobileSubmenus?.technologies || [],
    "/solutions": dict?.navbar?.mobileSubmenus?.solutions || [],
  } as const;

  const currentHubData = (Object.values(aiToolsData).find(
    (g: any) => g.title === selectedHub,
  ) || Object.values(aiToolsData)[0]) as any;

  const currentARHubData = (Object.values(arToolsData).find(
    (g: any) => g.title === selectedARHub,
  ) || Object.values(arToolsData)[0]) as any;

  const getHubPath = (hubTitle: string): string => {
    switch (hubTitle) {
      case "VTO Gate":
        return "/vto";
      case "AR Space Gate":
        return "/ar-home";
      case "Visualization Tech Gate":
        return "/visualization-tech";
      case "AI Tech Gate":
        return "/ai-tech";
      case "AI Assistant Gate":
        return "/ai-assistant";
      default:
        return "/";
    }
  };

  // Mobile menu: same route config as desktop dropdowns
  const mobileServicesConfig = [
    { route: "/services/subscription", label: "Subscription Ready Technologies" },
    { route: "/services/technologies", label: "AI, AR, VR, VR Tech Development" },
    { route: "/services/backend", label: "Backend Systems Development" },
    { route: "/services/framework", label: "Custom Frameworks Development" },
    { route: "/services/website", label: "Website Development" },
    { route: "/services/game", label: "Games Development" },
    { route: "/services/app", label: "Application Development" },
    { route: "/services/blockchain", label: "Blockchain Technology Solutions" },
    { route: "/services/multimedia", label: "Multimedia Applications" },
    { route: "/services/wayfinder", label: "Wayfinder Applications" },
  ];
  const mobileSolutionsConfig = [
    { route: "/solutions/accessories-brand", label: "For Accessories Brands" },
    { route: "/solutions/beauty-brand", label: "For Beauty Brands" },
    { route: "/solutions/ecommerce", label: "For E-Commerce Platforms" },
    { route: "/solutions/developers-brand", label: "For Developers" },
    { route: "/solutions/home-furniture", label: "For Home & Furniture Brands" },
  ];

  return (
    <div style={{ zIndex: 9999 }} className="relative">
      <style>{fadeInStyles}</style>
      {/* Nav */}
      <nav
        dir={locale === "ar" ? "rtl" : "ltr"}
        className={`xs:px-4 xs:py-5 relative z-50 flex cursor-pointer items-center justify-between px-6 py-6 ${navClassName}`}
        onMouseLeave={handleMouseLeave}
      >
        {/* Logo */}
        <Link href={`/${locale}`}>
          <div
            className="flex items-center gap-4"
            onMouseEnter={() => {
              // Clear timeout when hovering over logo to keep dropdown open
              if (closeTimeoutRef.current) {
                clearTimeout(closeTimeoutRef.current);
                closeTimeoutRef.current = null;
              }
            }}
          >
            <AnimatedLogo
              className={`aspect-square h-10 md:h-15 ${locale === "ar" ? "scale-x-[-1]" : ""}`}
            />
            <img src="/svgs/logo-text.svg" />
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center space-x-2 lg:flex xl:space-x-3 2xl:space-x-4">
          {navItems
            .filter(
              (item: any) =>
                item.href !== `/${locale}/auth` &&
                item.href !==
                  normalizeNavItems([{ href: "#" }], locale)[0].href,
            )
            .map((item: any, index: number) => {
              const isDropdownActive =
                activeDropdown === stripLocale(item.href);

              const linkClasses = `font-oxanium group relative px-2 py-2.5 text-xs font-normal cursor-pointer capitalize transition-all duration-300 active:scale-95 lg:px-2.5 lg:text-sm xl:px-3 xl:text-base ${
                item.isGradientText
                  ? "bg-gradient-to-r from-cyan-400 via-green-400 via-orange-400 via-yellow-400 to-red-400 bg-clip-text text-transparent hover:from-cyan-300 hover:via-green-300 hover:via-orange-300 hover:via-yellow-300 hover:to-red-300"
                  : "text-white"
              }`;

              const NavLinkInner = (
                <>
                  {item.label}

                  {/* SHADOW */}
                  {!item.isGradientText && (
                    <div
                      className={`absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-green-400/0 via-orange-400/0 via-yellow-400/0 to-red-400/0 blur-lg transition-all duration-300 group-hover:from-green-400/20 group-hover:via-orange-400/20 group-hover:via-yellow-400/20 group-hover:to-red-400/20 ${isDropdownActive ? "from-green-400/20 via-orange-400/20 via-yellow-400/20 to-red-400/20" : ""} `}
                    />
                  )}

                  {/* UNDERLINE */}
                  <div
                    className={`absolute right-1 -bottom-2 left-1 h-px bg-gradient-to-r from-yellow-500 to-yellow-400 transition-all duration-300 ${isDropdownActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"} `}
                  />
                </>
              );

              const isDirectLink = [
                "/en/demo-store",
                "/en/about",
                "/ar/demo-store",
                "/ar/about",
              ].includes(item.href);

              return (
                <div
                  key={index}
                  className="relative whitespace-nowrap"
                  onMouseEnter={() => handleMouseEnter(item.href)}
                  dir={locale === "ar" ? "rtl" : "ltr"}
                >
                  {isDirectLink ? (
                    <Link href={item.href} className={linkClasses}>
                      {NavLinkInner}
                    </Link>
                  ) : (
                    <div className={`${linkClasses} cursor-default`}>
                      {NavLinkInner}
                    </div>
                  )}

                  {/* AI Tools Dropdown */}
                  {stripLocale(item.href) === "/ai-tools" &&
                    activeDropdown === "/ai-tools" && (
                      <div
                        className={`absolute top-full z-50 mt-4 max-h-[500px] w-[850px] overflow-hidden rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-black/10 ${locale === "ar" ? "left-[-600px]" : "left-[-100px]"}`}
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/ai-tools")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="relative z-10 flex h-full">
                          {/* Left */}
                          <div
                            className={`dropdown-scroll max-h-[500px] w-[280px] overflow-y-auto p-8 ${locale === "ar" ? "border-l border-white/10" : "border-r border-white/10"}`}
                          >
                            <div className="space-y-6">
                              {Object.keys(aiToolsData).map((hubName) => {
                                const hubData = (aiToolsData as any)[hubName];
                                return (
                                  <div key={hubName}>
                                    <div className="mb-3 px-5">
                                      <Link
                                        href={`/${locale}/gate${getHubPath(hubData.title)}`}
                                      >
                                        <h3
                                          className="font-oxanium mb-1 text-sm font-semibold underline underline-offset-4"
                                          style={{ color: "#49ff35" }}
                                        >
                                          {hubData.title}
                                        </h3>
                                      </Link>
                                    </div>
                                    <div className="space-y-1">
                                      {hubData.suites.map(
                                        (suite: any, i: number) => (
                                          <div
                                            key={i}
                                            className={`group flex items-center gap-4 rounded-xl px-3 py-2 transition-all duration-200 ${
                                              selectedHub === suite.name
                                                ? "border border-white/40 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm"
                                                : "hover:bg-white/10"
                                            }`}
                                            onMouseEnter={() =>
                                              setSelectedHub(suite.name)
                                            }
                                          >
                                            <div className="flex h-6 w-6 items-center justify-center">
                                              <img
                                                src={`/images/gate/vto/Local iconset (${(i % 8) + 1}).png`}
                                                alt={suite.name}
                                                className="h-4 w-4 object-contain"
                                                style={{
                                                  filter:
                                                    "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
                                                }}
                                              />
                                            </div>
                                            <span className="text-xs font-medium text-[#ECECED] transition-colors">
                                              {suite.name}
                                            </span>
                                          </div>
                                        ),
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right */}
                          <div className="flex-1 p-8">
                            <div className="mb-6">
                              {/* View Hub */}
                              <div className="mt-6 px-3">
                                <Link
                                  href={`/${locale}${(() => {
                                    const suiteData = (
                                      Object.values(aiToolsData) as any
                                    )
                                      .flatMap((group: any) => group.suites)
                                      .find(
                                        (suite: any) =>
                                          suite.name === selectedHub,
                                      );
                                    if (suiteData?.link)
                                      return stripLocale(suiteData.link);
                                    return (
                                      ((Object.values(aiToolsData) as any).find(
                                        (g: any) => g.title === selectedHub,
                                      )?.link as string) || "/gate/ai-tech"
                                    );
                                  })()}`}
                                  className="flex items-center gap-2 text-sm font-semibold text-[#ECECED] transition-colors"
                                >
                                  {selectedHub}
                                </Link>
                              </div>
                            </div>

                            <div className="max-h=[450px] max-h-[450px] space-y-4 overflow-y-auto pr-2">
                              {(() => {
                                const groupData = (
                                  Object.values(aiToolsData) as any
                                ).find(
                                  (group: any) => group.title === selectedHub,
                                );
                                if (groupData) {
                                  return groupData.suites.map(
                                    (suite: any, i: number) => (
                                      <div key={i} className="mr-2">
                                        <Link
                                          href={`/${locale}${stripLocale(suite.link || "")}`}
                                          className="flex gap-4 rounded-xl border border-white/40 bg-gradient-to-br from-white/10 to-white/5 p-3 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
                                        >
                                          <div className="h-[88px] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                            <img
                                              src={suite.image}
                                              alt={suite.name}
                                              className="h-full w-full object-cover"
                                            />
                                          </div>
                                          <div className="flex-1">
                                            <h4 className="mb-2 text-base font-semibold text-white">
                                              {suite.name}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-1 text-sm">
                                              {suite.items?.map(
                                                (
                                                  item: string,
                                                  itemIndex: number,
                                                ) => (
                                                  <React.Fragment
                                                    key={itemIndex}
                                                  >
                                                    <span className="text-white/70">
                                                      {item}
                                                    </span>
                                                    {itemIndex <
                                                      suite.items.length -
                                                        1 && (
                                                      <div className="mx-1 h-5 w-px bg-white/30"></div>
                                                    )}
                                                  </React.Fragment>
                                                ),
                                              )}
                                            </div>
                                          </div>
                                        </Link>

                                        {suite.subSuites && (
                                          <div className="mt-2 ml-4 space-y-2">
                                            {suite.subSuites.map(
                                              (
                                                subSuite: any,
                                                subIndex: number,
                                              ) => (
                                                <div
                                                  key={subIndex}
                                                  className="rounded-lg border border-white/10 bg-white/5 p-3"
                                                >
                                                  <div className="mb-2 flex gap-3">
                                                    {subSuite.image && (
                                                      <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded-md">
                                                        <img
                                                          src={subSuite.image}
                                                          alt={subSuite.name}
                                                          className="h-full w-full object-cover"
                                                        />
                                                      </div>
                                                    )}
                                                    <div className="flex-1">
                                                      <h5 className="mb-1 text-sm font-medium break-words text-white/90">
                                                        {subSuite.name}
                                                      </h5>
                                                      <div className="flex flex-wrap items-center gap-1 text-xs">
                                                        {subSuite.items.map(
                                                          (
                                                            item: string,
                                                            itemIndex: number,
                                                          ) => (
                                                            <React.Fragment
                                                              key={itemIndex}
                                                            >
                                                              <span className="break-words text-white/60">
                                                                {item}
                                                              </span>
                                                              {itemIndex <
                                                                subSuite.items
                                                                  .length -
                                                                  1 && (
                                                                <span className="text-white/30">
                                                                  |
                                                                </span>
                                                              )}
                                                            </React.Fragment>
                                                          ),
                                                        )}
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              ),
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    ),
                                  );
                                } else {
                                  const suiteData = (
                                    Object.values(aiToolsData) as any
                                  )
                                    .flatMap((group: any) => group.suites)
                                    .find(
                                      (suite: any) =>
                                        suite.name === selectedHub,
                                    );

                                  if (suiteData?.subSuites) {
                                    return suiteData.subSuites.map(
                                      (subSuite: any, subIndex: number) => (
                                        <div key={subIndex} className="mr-2">
                                          <Link
                                            href={`/${locale}${stripLocale(subSuite.link || "/tech/skin-insight")}`}
                                            className="block cursor-pointer rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-200 hover:bg-white/10"
                                          >
                                            <div className="mb-3 flex gap-4">
                                              {subSuite.image && (
                                                <div className="h-[5.5rem] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                                  <img
                                                    src={subSuite.image}
                                                    alt={subSuite.name}
                                                    className="h-full w-full object-cover"
                                                  />
                                                </div>
                                              )}
                                              <div className="flex-1">
                                                {/* Title as a link */}
                                                <h4 className="mb-2 text-base font-semibold break-words text-[#FAFAFA] hover:text-white">
                                                  {subSuite.name}
                                                </h4>

                                                {/* Each item as its own link */}
                                                <div className="flex flex-wrap items-center gap-1 text-sm font-semibold text-[#CECFD2]">
                                                  {subSuite.items?.map(
                                                    (
                                                      item: string,
                                                      itemIndex: number,
                                                    ) => {
                                                      const href =
                                                        routeMap[item] ??
                                                        stripLocale(
                                                          subSuite.link || "",
                                                        );

                                                      return (
                                                        <React.Fragment
                                                          key={itemIndex}
                                                        >
                                                          <Link
                                                            href={`/${locale}${href}`}
                                                            onClick={() =>
                                                              setActiveDropdown(
                                                                null,
                                                              )
                                                            }
                                                          >
                                                            <span className="break-words underline underline-offset-4 hover:text-white">
                                                              {item}
                                                            </span>
                                                          </Link>
                                                          {itemIndex <
                                                            subSuite.items
                                                              .length -
                                                              1 && (
                                                            <span className="text-white/30">
                                                              |
                                                            </span>
                                                          )}
                                                        </React.Fragment>
                                                      );
                                                    },
                                                  )}
                                                </div>
                                              </div>
                                            </div>
                                          </Link>
                                        </div>
                                      ),
                                    );
                                  } else if (suiteData) {
                                    return (
                                      <div className="mr-2">
                                        <Link
                                          href={`/${locale}${suiteData.link}`}
                                          className="flex gap-4 rounded-xl border border-white/40 bg-gradient-to-br from-white/10 to-white/5 p-3 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
                                        >
                                          <div className="h-[88px] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                            <img
                                              src={suiteData.image}
                                              alt={suiteData.name}
                                              className="h-full w-full object-cover"
                                            />
                                          </div>
                                          <div className="flex-1">
                                            <h4 className="mb-2 text-base font-semibold text-white">
                                              {suiteData.name}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-1 text-sm">
                                              {suiteData.items?.map(
                                                (
                                                  item: string,
                                                  itemIndex: number,
                                                ) => (
                                                  <React.Fragment
                                                    key={itemIndex}
                                                  >
                                                    <span className="text-white/70">
                                                      {item}
                                                    </span>
                                                    {itemIndex <
                                                      suiteData.items.length -
                                                        1 && (
                                                      <div className="mx-1 h-5 w-px bg-white/30"></div>
                                                    )}
                                                  </React.Fragment>
                                                ),
                                              )}
                                            </div>
                                          </div>
                                        </Link>
                                      </div>
                                    );
                                  }
                                }
                                return null;
                              })()}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Technologies Dropdown */}
                  {stripLocale(item.href) === "/technologies" &&
                    activeDropdown === "/technologies" && (
                      <div
                        className="absolute top-full left-1/2 z-50 mt-4 w-auto -translate-x-1/2 transform overflow-hidden rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-black/10"
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/technologies")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="relative z-10 px-5 py-6">
                          {" "}
                          <div className="space-y-2">
                            {(dict?.navbar?.dropdowns?.technologies || []).map(
                              (tech: any, idx: number) => (
                                <Link
                                  key={idx}
                                  href={`/${locale}${tech.link || "/technologies"}`}
                                  className="group flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-white/10"
                                >
                                  <div className="flex h-5 w-5 items-center justify-center">
                                    <img
                                      src={tech.icon}
                                      alt={tech.name}
                                      className="h-4 w-4 object-contain"
                                      style={{
                                        filter:
                                          "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
                                      }}
                                    />
                                  </div>
                                  <span className="font-oxanium text-sm text-[#ECECED] transition-colors group-hover:text-white">
                                    {tech.name}
                                  </span>
                                </Link>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Services Dropdown */}
                  {stripLocale(item.href) === "/services" &&
                    activeDropdown === "/services" && (
                      <div
                        className="absolute top-full left-1/2 z-50 mt-4 w-auto -translate-x-1/2 transform overflow-hidden rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-black/10"
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/services")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="px-5 py-6">
                          <div className="space-y-2">
                            {(
                              dict?.navbar?.dropdowns?.services || [
                                "Subscription Ready Technologies",
                                "AI, AR, VR, VR Tech Development",
                                "Backend Systems Development",
                                "Custom Frameworks Development",
                                "Website Development",
                                "Games Development",
                                "Application Development",
                                "Blockchain Technology Solutions",
                                "Multimedia Applications",
                                "Wayfinder Applications",
                              ]
                            ).map((service: string, idx: number) => {
                              // 1. Define configuration for routes and icons
                              const config = [
                                {
                                  route: "/services/subscription",
                                  icon: "/images/navbar/streamline-flex_subscription-cashflow.png",
                                },
                                {
                                  route: "/services/technologies", // AI/AR/VR
                                  icon: "/images/navbar/la_vr-cardboard.png",
                                },
                                {
                                  route: "/services/backend",
                                  icon: "/images/navbar/streamline-sharp_database.png",
                                },
                                {
                                  route: "/services/framework",
                                  icon: "/images/navbar/simple-icons_framework.png",
                                },
                                {
                                  route: "/services/website",
                                  icon: "/images/navbar/streamline_browser-website-1.png",
                                },
                                {
                                  route: "/services/game",
                                  icon: "/images/navbar/fluent-mdl2_game.png",
                                },
                                {
                                  route: "/services/app",
                                  icon: "/images/navbar/tdesign_app.png",
                                },
                                {
                                  route: "/services/blockchain",
                                  icon: "/images/navbar/eos-icons_blockchain.png",
                                },
                                {
                                  route: "/services/multimedia",
                                  icon: "/images/navbar/grommet-icons_multimedia.png",
                                },
                                {
                                  route: "/services/wayfinder",
                                  icon: "/images/navbar/icon-park-outline_find.png",
                                },
                              ];

                              const currentItem = config[idx] || config[0];

                              return (
                                <Link
                                  key={idx}
                                  href={`/${locale}${currentItem.route}`}
                                  // 2. Added relative z-10 for clicking issues
                                  className="group relative z-10 flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-white/10"
                                >
                                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center">
                                    <img
                                      src={currentItem.icon}
                                      alt={service}
                                      className="h-4 w-4 object-contain"
                                      style={{
                                        filter:
                                          "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
                                      }}
                                    />
                                  </div>
                                  <span className="font-oxanium relative text-sm text-[#ECECED] transition-colors group-hover:text-white">
                                    {service}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Solutions Dropdown */}
                  {stripLocale(item.href) === "/solutions" &&
                    activeDropdown === "/solutions" && (
                      <div
                        className="absolute top-full left-1/2 z-50 mt-4 w-auto -translate-x-1/2 transform overflow-hidden rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-black/10"
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/solutions")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="px-5 py-6">
                          <div className="space-y-2">
                            {(
                              dict?.navbar?.dropdowns?.solutions || [
                                "For Accessories Brands",
                                "For Beauty Brands",
                                "For E-Commerce Platforms",
                                "For Developers",
                                "For Home & Furniture Brands",
                              ]
                            ).map((solution: string, idx: number) => {
                              // 1. Define Routes & Icons
                              const config = [
                                {
                                  route: "/solutions/accessories-brand",
                                  icon: "/images/navbar/solutions/Local iconset.png",
                                },
                                {
                                  route: "/solutions/beauty-brand",
                                  icon: "/images/navbar/solutions/Local iconset-1.png",
                                },
                                {
                                  route: "/solutions/ecommerce",
                                  icon: "/images/navbar/solutions/Group.png",
                                },
                                {
                                  route: "/solutions/developers-brand",
                                  icon: "/images/navbar/solutions/hugeicons_developer.png",
                                },
                                {
                                  route: "/solutions/home-furniture",
                                  icon: "/images/navbar/solutions/sofa-single.png",
                                },
                              ];

                              const currentItem = config[idx] || config[0];

                              return (
                                <Link
                                  key={idx}
                                  // 2. Prepend the 'locale' variable (e.g., 'en' or 'ar')
                                  href={`/${locale}${currentItem.route}`}
                                  // 3. 'w-full' and 'flex' on the Link ensure the whole row is clickable
                                  className="group relative z-10 flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-white/10"
                                >
                                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center">
                                    <img
                                      src={currentItem.icon}
                                      alt={solution}
                                      className="h-4 w-4 object-contain"
                                      style={{
                                        filter:
                                          "brightness(0) saturate(100%) invert(72%) sepia(94%) saturate(2854%) hue-rotate(128deg) brightness(99%) contrast(101%)",
                                      }}
                                    />
                                  </div>
                                  <span className="font-oxanium text-sm text-[#ECECED] transition-colors group-hover:text-white">
                                    {solution}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Packages Dropdown */}
                  {stripLocale(item.href) === "/packages" &&
                    activeDropdown === "/packages" && (
                      <div
                        className={`absolute top-full z-50 mt-4 mr-4 max-h-[650px] w-[1300px] overflow-hidden rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-black/10 ${locale === "ar" ? "left-[-500px]" : "left-[-800px]"}`}
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/packages")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="relative z-10 flex h-full">
                          {/* Left Side - VTO Tech Gate */}
                          <div className="dropdown-scroll max-h-[650px] w-1/2 p-8">
                            {(dict?.packagesData?.gates || [])
                              .slice(0, 1)
                              .map((gate: any, gateIdx: number) => (
                                <div key={gateIdx}>
                                  {/* Gate Title */}
                                  <h3
                                    className="font-oxanium mb-2 flex items-center text-sm font-bold"
                                    style={{ color: "#49ff35" }}
                                  >
                                    <span>{gate.name}</span>
                                    <svg
                                      className="mx-12"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="10"
                                      height="7"
                                      viewBox="0 0 10 7"
                                      fill="none"
                                    >
                                      <path
                                        d="M8.57842 4.92877L4.92884 1.24997L1.25003 4.89954"
                                        stroke="#4AFF35"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </h3>

                                  {/* Separator Line */}
                                  <div className="mb-6 h-[1.5px] bg-[#FFFFFF40]"></div>

                                  {/* Hubs Grid - 3 columns dengan manual grouping */}
                                  <div className="grid grid-cols-3 gap-x-6 gap-y-6">
                                    {/* Column 1: Makeup Hub, Lenses Hub, Nails Hub */}
                                    <div className="space-y-6">
                                      {(gate.hubs || [])
                                        .slice(0, 1)
                                        .map((hub: any, hubIdx: number) => {
                                          return (
                                            <div
                                              key={hubIdx}
                                              className="space-y-3"
                                            >
                                              <Link
                                                href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                              >
                                                <h4
                                                  className="font-oxanium mb-2 cursor-pointer text-sm font-semibold break-words underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                  style={{ color: "#02FEE4" }}
                                                >
                                                  {hub.name}
                                                </h4>
                                              </Link>
                                              {hub.suites ? (
                                                <div className="space-y-3">
                                                  {hub.suites.map(
                                                    (
                                                      suite: any,
                                                      suiteIdx: number,
                                                    ) => (
                                                      <div key={suiteIdx}>
                                                        <Link
                                                          href={`/${locale}/pricing?type=${suite.name.replace(/\s+/g, "")}`}
                                                          className="mb-1 block text-xs font-medium break-words text-white underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                        >
                                                          {suite.name}
                                                        </Link>
                                                        {suite.items && (
                                                          <div className="space-y-1">
                                                            {suite.items.map(
                                                              (
                                                                item: string,
                                                                itemIdx: number,
                                                              ) => (
                                                                <Link
                                                                  key={itemIdx}
                                                                  href={`/${locale}/pricing?type=${item.replace(/\s+/g, "")}`}
                                                                >
                                                                  <div className="cursor-pointer text-xs break-words text-white/50 underline underline-offset-4 hover:text-white/80">
                                                                    {item}
                                                                  </div>
                                                                </Link>
                                                              ),
                                                            )}
                                                          </div>
                                                        )}
                                                      </div>
                                                    ),
                                                  )}
                                                </div>
                                              ) : null}
                                            </div>
                                          );
                                        })}
                                      {/* Lenses Hub */}
                                      {(gate.hubs || [])
                                        .slice(1, 2)
                                        .map((hub: any, hubIdx: number) => (
                                          <div
                                            key={hubIdx}
                                            className="space-y-3"
                                          >
                                            <Link
                                              href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                            >
                                              <h4
                                                className="font-oxanium mb-2 cursor-pointer text-sm font-semibold underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                style={{ color: "#02FEE4" }}
                                              >
                                                {hub.name}
                                              </h4>
                                            </Link>
                                            <div className="space-y-1">
                                              {hub.items &&
                                                hub.items.map(
                                                  (
                                                    item: string,
                                                    itemIdx: number,
                                                  ) => (
                                                    <Link
                                                      key={itemIdx}
                                                      href={`/${locale}/pricing?type=${item.replace(/\s+/g, "")}`}
                                                      className="block cursor-pointer text-xs break-words text-white/50 underline underline-offset-4 hover:text-white/80"
                                                    >
                                                      {item}
                                                    </Link>
                                                  ),
                                                )}
                                            </div>
                                          </div>
                                        ))}
                                      {/* Nails Hub */}
                                      {(gate.hubs || [])
                                        .slice(2, 3)
                                        .map((hub: any, hubIdx: number) => (
                                          <div
                                            key={hubIdx}
                                            className="space-y-3"
                                          >
                                            <Link href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}>
                                              <h4
                                                className="font-oxanium mb-2 cursor-pointer text-sm font-semibold underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                style={{ color: "#02FEE4" }}
                                              >
                                                {hub.name}
                                              </h4>
                                            </Link>
                                            <div className="space-y-1">
                                              {hub.items &&
                                                hub.items.map(
                                                  (
                                                    item: string,
                                                    itemIdx: number,
                                                  ) => (
                                                    <Link
                                                      key={itemIdx}
                                                      href={`/${locale}/pricing?type=${item.replace(/\s+/g, "")}`}
                                                      className="block cursor-pointer text-xs break-words text-white/50 underline underline-offset-4 hover:text-white/80"
                                                    >
                                                      {item}
                                                    </Link>
                                                  ),
                                                )}
                                            </div>
                                          </div>
                                        ))}
                                    </div>

                                    {/* Column 2: Accessories Hub */}
                                    <div className="space-y-6">
                                      {(gate.hubs || [])
                                        .slice(3, 4)
                                        .map((hub: any, hubIdx: number) => (
                                          <div
                                            key={hubIdx}
                                            className="space-y-3"
                                          >
                                            <Link
                                              href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                            >
                                              <h4
                                                className="font-oxanium mb-2 cursor-pointer text-sm font-semibold break-words underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                style={{ color: "#02FEE4" }}
                                              >
                                                {hub.name}
                                              </h4>
                                            </Link>
                                            {hub.suites ? (
                                              <div className="space-y-3">
                                                {hub.suites.map(
                                                  (
                                                    suite: any,
                                                    suiteIdx: number,
                                                  ) => (
                                                      <div key={suiteIdx}>
                                                        <Link
                                                          href={`/${locale}/pricing?type=${suite.name.replace(/\s+/g, "")}`}
                                                          className="mb-1 block cursor-pointer text-xs font-medium break-words text-white underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                        >
                                                          {suite.name}
                                                        </Link>
                                                        {suite.items && (
                                                          <div className="space-y-1">
                                                            {suite.items.map(
                                                              (
                                                                item: string,
                                                                itemIdx: number,
                                                              ) => {
                                                                return (
                                                                  <Link
                                                                    key={
                                                                      itemIdx
                                                                    }
                                                                    href={`/${locale}${getItemLink(item, suite.name)}`}
                                                                  >
                                                                    <div className="cursor-pointer text-xs break-words text-white/50 underline underline-offset-4 hover:text-white/80">
                                                                      {item}
                                                                    </div>
                                                                  </Link>
                                                                );
                                                              },
                                                            )}
                                                          </div>
                                                        )}
                                                      </div>
                                                  ),
                                                )}
                                              </div>
                                            ) : null}
                                          </div>
                                        ))}
                                    </div>

                                    {/* Column 3: Hair Hub, Mix'nMatch Hub, Smart Mirror Glam Hub */}
                                    <div className="space-y-6">
                                      {(gate.hubs || [])
                                        .slice(4)
                                        .map((hub: any, hubIdx: number) => (
                                            <div
                                              key={hubIdx}
                                              className="space-y-3"
                                            >
                                              <Link
                                                href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                              >
                                                <h4
                                                  className="font-oxanium mb-2 cursor-pointer text-sm font-semibold underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                  style={{ color: "#02FEE4" }}
                                                >
                                                  {hub.name}
                                                </h4>
                                              </Link>
                                              <div className="space-y-1">
                                                {hub.items &&
                                                  hub.items.map(
                                                    (
                                                      item: string,
                                                      itemIdx: number,
                                                    ) => (
                                                      <Link
                                                        key={itemIdx}
                                                        href={`/${locale}${getItemLink(item, hub.name)}`}
                                                      >
                                                        <div className="cursor-pointer text-xs break-words text-white/50 underline underline-offset-4 hover:text-white/80">
                                                          {item}
                                                        </div>
                                                      </Link>
                                                    ),
                                                  )}
                                              </div>
                                            </div>
                                        ))}
                                    </div>
                                  </div>
                                </div>
                              ))}
                          </div>

                          {/* Right Side - AI Tech Gate, AR Space Gate, AI Assistant Gate, Visualization Tech Gate */}
                          <div className="dropdown-scroll max-h-[650px] w-1/2 overflow-y-auto p-8">
                            <div className="grid grid-cols-2 gap-8">
                              {/* Column 1: AI Tech Gate */}
                              <div>
                                {(dict?.packagesData?.gates || [])
                                  .slice(1, 2)
                                  .map((gate: any, gateIdx: number) => (
                                    <div key={gateIdx} className="space-y-4">
                                      {/* Gate Title */}
                                      <h3
                                        className="font-oxanium mb-2 flex items-center text-sm font-bold"
                                        style={{ color: "#49ff35" }}
                                      >
                                        <span>{gate.name}</span>
                                        <svg
                                          className="mx-12"
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="10"
                                          height="7"
                                          viewBox="0 0 10 7"
                                          fill="none"
                                        >
                                          <path
                                            d="M8.57842 4.92877L4.92884 1.24997L1.25003 4.89954"
                                            stroke="#4AFF35"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                      </h3>

                                      {/* Separator Line */}
                                      <div className="mb-4 h-[1.5px] bg-[#FFFFFF40]"></div>

                                      {/* Hubs */}
                                      <div className="space-y-5">
                                        {(gate.hubs || []).map(
                                          (hub: any, hubIdx: number) => (
                                            <div
                                              key={hubIdx}
                                              className="space-y-2"
                                            >
                                              {/* Hub Title */}
                                              <Link
                                                href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                              >
                                                <h4
                                                  className="font-oxanium cursor-pointer text-sm font-semibold underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                  style={{ color: "#02FEE4" }}
                                                >
                                                  {hub.name}
                                                </h4>
                                              </Link>

                                              {/* Suites */}
                                              {hub.suites ? (
                                                <div className="space-y-3">
                                                  {hub.suites.map(
                                                    (
                                                      suite: any,
                                                      suiteIdx: number,
                                                    ) => (
                                                      <div key={suiteIdx}>
                                                        <Link
                                                          href={`/${locale}${getItemLink(suite.name, hub.name)}`}
                                                        >
                                                          <div className="mb-1 cursor-pointer text-xs font-medium text-white underline underline-offset-4 transition-colors hover:text-cyan-300">
                                                            {suite.name}
                                                          </div>
                                                        </Link>
                                                        {suite.items && (
                                                          <div className="space-y-1">
                                                            {suite.items.map(
                                                              (
                                                                item: string,
                                                                itemIdx: number,
                                                              ) => (
                                                                <Link
                                                                  key={itemIdx}
                                                                  href={`/${locale}${getItemLink(item, suite.name)}`}
                                                                >
                                                                  <div className="cursor-pointer text-xs text-white/50 underline underline-offset-4 hover:text-white/80">
                                                                    {item}
                                                                  </div>
                                                                </Link>
                                                              ),
                                                            )}
                                                          </div>
                                                        )}
                                                      </div>
                                                    ),
                                                  )}
                                                </div>
                                              ) : null}
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    </div>
                                  ))}
                              </div>

                              {/* Column 2: AR Space Gate, AI Assistant Gate, Visualization Tech Gate */}
                              <div className="space-y-8">
                                {(dict?.packagesData?.gates || [])
                                  .slice(2)
                                  .map((gate: any, gateIdx: number) => (
                                    <div key={gateIdx} className="space-y-4">
                                      {/* Gate Title */}
                                      <h3
                                        className="font-oxanium mb-2 flex items-center text-sm font-bold"
                                        style={{ color: "#49ff35" }}
                                      >
                                        <span>{gate.name}</span>
                                        <svg
                                          className="mx-12"
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="10"
                                          height="7"
                                          viewBox="0 0 10 7"
                                          fill="none"
                                        >
                                          <path
                                            d="M8.57842 4.92877L4.92884 1.24997L1.25003 4.89954"
                                            stroke="#4AFF35"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                      </h3>

                                      {/* Separator Line */}
                                      <div className="mb-4 h-[1.5px] bg-[#FFFFFF40]"></div>

                                      {/* Hubs */}
                                      <div className="space-y-4">
                                        {(gate.hubs || []).map(
                                          (hub: any, hubIdx: number) => (
                                            <div
                                              key={hubIdx}
                                              className="space-y-2"
                                            >
                                              {/* Hub Title */}
                                              <Link
                                                href={`/${locale}/pricing?type=${hub.name.replace(/\s+/g, "")}`}
                                              >
                                                <h4
                                                  className="font-oxanium text-sm font-semibold underline underline-offset-4 transition-colors hover:text-cyan-300"
                                                  style={{ color: "#02FEE4" }}
                                                >
                                                  {hub.name}
                                                </h4>
                                              </Link>

                                              {/* Direct Items */}
                                              <div className="space-y-1">
                                                {hub.items &&
                                                  hub.items.map(
                                                    (
                                                      item: string,
                                                      itemIdx: number,
                                                    ) => (
                                                      <Link
                                                        key={itemIdx}
                                                        href={`/${locale}/pricing?type=${item.replace(/\s+/g, "")}`}
                                                        className="block cursor-pointer text-xs text-white/50 underline underline-offset-4 hover:text-white/80"
                                                      >
                                                        {item}
                                                      </Link>
                                                    ),
                                                  )}
                                              </div>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  {/* AR Tools Dropdown */}
                  {stripLocale(item.href) === "/ar-tools" &&
                    activeDropdown === "/ar-tools" && (
                      <div
                        className={`absolute top-full z-50 mt-4 mr-4 w-[850px] rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl ${locale === "ar" ? "left-[-600px]" : "right-[-600px]"}`}
                        style={{ backgroundColor: "#0c111d" }}
                        onMouseEnter={() => setActiveDropdown("/ar-tools")}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="relative z-10 flex h-full">
                          {/* Left */}
                          <div
                            className={`dropdown-scroll h-[calc(100dvh-100px)] min-h-0 w-[280px] overflow-y-auto px-8 py-5 ${
                              locale === "ar"
                                ? "border-l border-white/10"
                                : "border-r border-white/10"
                            }`}
                          >
                            <div className="space-y-6">
                              {Object.keys(arToolsData).map((hubName) => {
                                const hubData = (arToolsData as any)[hubName];
                                return (
                                  <div key={hubName}>
                                    <div className="mb-3 px-5">
                                      <Link
                                        href={`/${locale}/gate${getHubPath(hubData.title)}`}
                                      >
                                        <h3
                                          className="font-oxanium mb-1 text-lg font-semibold underline"
                                          style={{ color: "#49ff35" }}
                                        >
                                          {hubData.title}
                                        </h3>
                                      </Link>
                                    </div>
                                    <div className="space-y-1">
                                      {hubData.suites.map(
                                        (suite: any, i: number) => {
                                          let iconNumber;

                                          if (hubData.title === "VTO Gate") {
                                            // VTO Gate uses icons 1-7
                                            iconNumber = (i % 7) + 1;
                                          } else if (
                                            hubData.title === "AR Space Gate"
                                          ) {
                                            // AR Space Gate uses icon 8
                                            iconNumber = 8 + i;
                                          } else if (
                                            hubData.title ===
                                            "Visualization Tech Gate"
                                          ) {
                                            // Visualization Tech Gate uses icon 9
                                            iconNumber = 10;
                                          } else {
                                            // Fallback for any other gates
                                            iconNumber = (i % 8) + 1;
                                          }

                                          return (
                                            <div
                                              key={i}
                                              className={`group flex items-center gap-4 rounded-xl p-3 transition-all duration-200 ${
                                                selectedARHub === suite.name
                                                  ? "border border-white/30 bg-white/10 backdrop-blur-sm"
                                                  : "hover:bg-white/10"
                                              }`}
                                              onMouseEnter={() =>
                                                setSelectedARHub(suite.name)
                                              }
                                            >
                                              <div className="flex h-6 w-6 items-center justify-center">
                                                <img
                                                  src={`/images/gate/vto/Local iconset (${iconNumber}).png`}
                                                  alt={suite.name}
                                                  className="h-4 w-4 shrink-0 object-contain"
                                                />
                                              </div>
                                              <span className="text-xs font-medium text-[#ECECED] transition-colors">
                                                {suite.name}
                                              </span>
                                            </div>
                                          );
                                        },
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right */}
                          <div className="flex-1 p-5">
                            <div className="mb-4">
                              {/* View AR Hub */}
                              <div className="mt-6 px-3">
                                <Link
                                  href={`/${locale}${(() => {
                                    const suiteData = (
                                      Object.values(arToolsData) as any
                                    )
                                      .flatMap((group: any) => group.suites)
                                      .find(
                                        (suite: any) =>
                                          suite.name === selectedARHub,
                                      );
                                    if (suiteData?.link)
                                      return stripLocale(suiteData.link);
                                    return (
                                      ((Object.values(arToolsData) as any).find(
                                        (g: any) => g.title === selectedARHub,
                                      )?.link as string) || "/"
                                    );
                                  })()}`}
                                  className="font-inter flex items-center gap-2 text-sm font-semibold text-[#ECECED] transition-colors"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {selectedARHub}
                                  <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                  </svg>
                                </Link>
                              </div>
                            </div>
                            <div className="max-h-[500px] space-y-4 overflow-y-auto pr-2">
                              {(() => {
                                const groupData = (
                                  Object.values(arToolsData) as any
                                ).find(
                                  (group: any) => group.title === selectedARHub,
                                );
                                if (groupData) {
                                  return groupData.suites.map(
                                    (suite: any, i: number) => (
                                      <div key={i} className="mr-2">
                                        <Link
                                          href={`/${locale}${stripLocale(suite.link || "")}`}
                                          className="flex gap-4 rounded-xl border border-white/40 bg-gradient-to-br from-white/10 to-white/5 p-3 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
                                        >
                                          <div className="h-[88px] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                            <img
                                              src={suite.image}
                                              alt={suite.name}
                                              className="h-full w-full object-cover"
                                            />
                                          </div>
                                          <div className="flex-1">
                                            <h4 className="mb-2 text-base font-semibold text-white">
                                              {suite.name}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-1 text-sm">
                                              {suite.items?.map(
                                                (
                                                  item: string,
                                                  itemIndex: number,
                                                ) => (
                                                  <React.Fragment
                                                    key={itemIndex}
                                                  >
                                                    <span className="text-white/70">
                                                      {item}
                                                    </span>
                                                    {itemIndex <
                                                      suite.items.length -
                                                        1 && (
                                                      <div className="mx-1 h-5 w-px bg-white/30"></div>
                                                    )}
                                                  </React.Fragment>
                                                ),
                                              )}
                                            </div>
                                          </div>
                                        </Link>

                                        {suite.subSuites && (
                                          <div className="mt-2 ml-4 space-y-2">
                                            {suite.subSuites.map(
                                              (
                                                subSuite: any,
                                                subIndex: number,
                                              ) => (
                                                <Link
                                                  key={subIndex}
                                                  href={`/${locale}${stripLocale(subSuite.link || "#")}`}
                                                  className="block cursor-pointer rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-200 hover:bg-white/10"
                                                  onClick={() =>
                                                    setActiveDropdown(null)
                                                  }
                                                >
                                                  <div className="mb-2 flex gap-3">
                                                    {subSuite.image && (
                                                      <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded-md">
                                                        <img
                                                          src={subSuite.image}
                                                          alt={subSuite.name}
                                                          className="h-full w-full object-cover"
                                                        />
                                                      </div>
                                                    )}
                                                    <div className="flex-1">
                                                      <h5 className="mb-1 text-sm font-medium break-words text-white/90">
                                                        {subSuite.name}
                                                      </h5>
                                                      <div className="flex flex-wrap items-center gap-1 text-xs">
                                                        {subSuite.items.map(
                                                          (
                                                            item: string,
                                                            itemIndex: number,
                                                          ) => (
                                                            <React.Fragment
                                                              key={itemIndex}
                                                            >
                                                              <span className="break-words text-white/60">
                                                                {item}
                                                              </span>
                                                              {itemIndex <
                                                                subSuite.items
                                                                  .length -
                                                                  1 && (
                                                                <span className="text-white/30">
                                                                  |
                                                                </span>
                                                              )}
                                                            </React.Fragment>
                                                          ),
                                                        )}
                                                      </div>
                                                    </div>
                                                  </div>
                                                </Link>
                                              ),
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    ),
                                  );
                                } else {
                                  const suiteData = (
                                    Object.values(arToolsData) as any
                                  )
                                    .flatMap((group: any) => group.suites)
                                    .find(
                                      (suite: any) =>
                                        suite.name === selectedARHub,
                                    );

                                  if (suiteData?.subSuites) {
                                    return suiteData.subSuites.map(
                                      (subSuite: any, subIndex: number) => (
                                        <div key={subIndex} className="mr-2">
                                          <Link
                                            href={`/${locale}${stripLocale(subSuite.link || "#")}`}
                                            className="block rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-200 hover:bg-white/10"
                                          >
                                            <div className="mb-3 flex gap-4">
                                              {subSuite.image && (
                                                <div className="h-[5.5rem] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                                  <img
                                                    src={subSuite.image}
                                                    alt={subSuite.name}
                                                    className="h-full w-full object-cover"
                                                  />
                                                </div>
                                              )}
                                              <div className="flex-1">
                                                <Link
                                                  href={`/${locale}${stripLocale(subSuite.link || "#")}`}
                                                  onClick={() =>
                                                    setActiveDropdown(null)
                                                  }
                                                >
                                                  <h4 className="mb-2 cursor-pointer text-base font-semibold break-words text-[#FAFAFA] hover:text-white">
                                                    {subSuite.name}
                                                  </h4>
                                                </Link>
                                                <div className="flex flex-wrap items-center gap-1 text-sm">
                                                  {subSuite.items ? (
                                                    subSuite.items?.map(
                                                      (
                                                        item: string,
                                                        itemIndex: number,
                                                      ) => {
                                                        const routeMap: Record<
                                                          string,
                                                          string
                                                        > = {
                                                          "AR Wall Accents":
                                                            "/gate/ar-home/ar-wall-accent",
                                                          "AR Furniture":
                                                            "/gate/ar-home/ar-furniture",
                                                          "AR Decor":
                                                            "/gate/ar-home/ar-decor",
                                                          "360° Virtual Tour":
                                                            "/gate/ar-home/360-virtual-tours",
                                                        };

                                                        const matchedKey =
                                                          Object.keys(
                                                            routeMap,
                                                          ).find((key) =>
                                                            item.includes(key),
                                                          );

                                                        const href = matchedKey
                                                          ? routeMap[matchedKey]
                                                          : `${subSuite.link}/${item
                                                              .replace(
                                                                /vto/i,
                                                                "",
                                                              )
                                                              .trim()
                                                              .toLowerCase()
                                                              .replace(
                                                                /\s+/g,
                                                                "-",
                                                              )}`;

                                                        return (
                                                          <React.Fragment
                                                            key={itemIndex}
                                                          >
                                                            <Link
                                                              href={`/${locale}${href}`}
                                                              onClick={() =>
                                                                setActiveDropdown(
                                                                  null,
                                                                )
                                                              }
                                                            >
                                                              <span className="break-words text-white/70 underline underline-offset-4 hover:text-white">
                                                                {item}
                                                              </span>
                                                            </Link>
                                                            {itemIndex <
                                                              subSuite.items
                                                                .length -
                                                                1 && (
                                                              <span className="text-white/30">
                                                                |
                                                              </span>
                                                            )}
                                                          </React.Fragment>
                                                        );
                                                      },
                                                    )
                                                  ) : (
                                                    <span className="whitespace-break-spaces text-white/70">
                                                      {subSuite?.description}
                                                    </span>
                                                  )}
                                                </div>
                                              </div>
                                            </div>
                                          </Link>
                                        </div>
                                      ),
                                    );
                                  } else if (suiteData) {
                                    return (
                                      <div className="mr-2">
                                        <Link
                                          href={`/${locale}${stripLocale(suiteData.link || "")}`}
                                          className="flex gap-4 rounded-xl border border-white/40 bg-gradient-to-br from-white/10 to-white/5 p-3 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
                                        >
                                          <div className="h-[88px] w-36 flex-shrink-0 overflow-hidden rounded-md">
                                            <img
                                              src={suiteData.image}
                                              alt={suiteData.name}
                                              className="h-full w-full object-cover"
                                            />
                                          </div>
                                          <div className="flex-1">
                                            <h4 className="mb-2 text-base font-semibold text-white">
                                              {suiteData.name}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-1 text-sm">
                                              {suiteData.items?.map(
                                                (
                                                  item: string,
                                                  itemIndex: number,
                                                ) => (
                                                  <React.Fragment
                                                    key={itemIndex}
                                                  >
                                                    <span className="text-white/70">
                                                      {item}
                                                    </span>
                                                    {itemIndex <
                                                      suiteData.items.length -
                                                        1 && (
                                                      <div className="mx-1 h-5 w-px bg-white/30"></div>
                                                    )}
                                                  </React.Fragment>
                                                ),
                                              )}
                                            </div>
                                          </div>
                                        </Link>
                                      </div>
                                    );
                                  }
                                }
                                return null;
                              })()}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              );
            })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            title="Toggle mobile menu"
            className="rounded-lg p-2 text-white transition-colors hover:bg-slate-800 lg:hidden"
            onClick={toggleMobileMenu}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Language Toggle (desktop) */}
          <div className="relative hidden lg:block">
            <button
              onClick={toggleLanguage}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-white transition-colors duration-300 hover:bg-white/10"
              title={`Switch to ${currentLang === "en" ? "Arabic" : "English"}`}
            >
              <Languages className="h-4 w-4" />
              <span className="text-sm font-medium">
                {currentLang === "en" ? "AR" : "EN"}
              </span>
            </button>
          </div>

          {/* Login Button */}
          {!isAuthPage && !isPaymentPage && (
            <div className="relative hidden lg:block">
              <Link href={`/${locale}/auth`}>
                <GradientButton variant="glow" size="xs">
                  {dict?.navbar?.login || "Login"}
                </GradientButton>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Menu - Vertical Sidebar Style */}
      <div
        className={`fixed top-0 lg:hidden ${locale === "ar" ? "right-0" : "left-0"} bg-opacity-95 z-50 h-full w-full transform bg-[#0C111D] backdrop-blur-md transition-transform duration-300 ${
          isMobileMenuOpen
            ? "translate-x-0"
            : locale === "ar"
              ? "translate-x-full"
              : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div
            className={`flex ${locale === "ar" ? "flex-row-reverse" : "justify-between"} items-center border-b border-slate-700 px-6 py-6`}
          >
            <div className="flex items-center">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/df419664e71fa8ebfddd441ea0619b5646a5f378?width=447"
                alt="NOVAGATES"
                className="h-auto w-32 sm:w-40"
              />
            </div>
            <button
              title="Close Menu"
              className="rounded-lg p-2 text-white transition-colors hover:bg-slate-800"
              onClick={toggleMobileMenu}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Items - Vertical Sidebar Style */}
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-1 px-6 py-6">
              {/* AR Tools */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/ar-tools")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {dict?.navbar?.navItems?.[0]?.label || "AR Tools"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${
                      mobileActiveSubmenu === "/ar-tools" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/ar-tools" && (
                  <div className="animate-fadeIn space-y-3">
                    {/* VTO Gate */}
                    <div className="space-y-2">
                      <div
                        className="flex cursor-pointer items-center justify-between py-2"
                        onClick={() => toggleNestedSubmenu("/vto-gate")}
                      >
                        <h4 className="font-oxanium text-sm font-semibold text-teal-400">
                          {dict?.interactiveShowcase?.tabs?.vto || "VTO Gate"}
                        </h4>
                        <svg
                          className={`h-4 w-4 transform text-teal-400/60 transition-transform duration-200 ${
                            packagesNestedActiveSubmenu === "/vto-gate"
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {packagesNestedActiveSubmenu === "/vto-gate" && (
                        <div className="animate-fadeIn ml-4 space-y-2">
                          {/* Makeup Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.makeup || "Makeup Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/makeup`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/makeup-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/makeup-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/makeup-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                {/* Lip Suite */}
                                <div className="space-y-1">
                                  <div
                                    className="flex cursor-pointer items-center justify-between py-1"
                                    onClick={() =>
                                      toggleDeepestNestedSubmenu("/lip-suite")
                                    }
                                  >
                                    <span className="font-oxanium text-xs font-medium text-white/80">
                                      {dict?.makeupSuites?.lipSuite
                                        ?.suiteName || "Lip Suite"}
                                    </span>
                                    <svg
                                      className={`h-3 w-3 transform text-white/50 transition-transform duration-200 ${
                                        deepestNestedActiveSubmenu ===
                                        "/lip-suite"
                                          ? "rotate-180"
                                          : ""
                                      }`}
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  </div>
                                  {deepestNestedActiveSubmenu ===
                                    "/lip-suite" && (
                                    <div className="animate-fadeIn ml-4 space-y-1">
                                      <Link
                                        href={`/${locale}/hub/makeup/lip-suite/lip-shade`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.lipSuite
                                          ?.slides?.[0]?.title || "Lip Shade"}
                                      </Link>
                                      <Link
                                        href={`/${locale}/hub/makeup/lip-suite`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.lipSuite
                                          ?.slides?.[1]?.title || "Lip Gloss"}
                                      </Link>
                                      <Link
                                        href={`/${locale}/hub/makeup/lip-suite/lip-contour`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.lipSuite
                                          ?.slides?.[2]?.title || "Lip Liner"}
                                      </Link>
                                    </div>
                                  )}
                                </div>
                                {/* Eye Suite */}
                                <div className="space-y-1">
                                  <div
                                    className="flex cursor-pointer items-center justify-between py-1"
                                    onClick={() =>
                                      toggleDeepestNestedSubmenu("/eye-suite")
                                    }
                                  >
                                    <span className="font-oxanium text-xs font-medium text-white/80">
                                      {dict?.makeupSuites?.eyeSuite
                                        ?.suiteName || "Eye Suite"}
                                    </span>
                                    <svg
                                      className={`h-3 w-3 transform text-white/50 transition-transform duration-200 ${
                                        deepestNestedActiveSubmenu ===
                                        "/eye-suite"
                                          ? "rotate-180"
                                          : ""
                                      }`}
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  </div>
                                  {deepestNestedActiveSubmenu ===
                                    "/eye-suite" && (
                                    <div className="animate-fadeIn ml-4 space-y-1">
                                      <Link
                                        href={`/${locale}/hub/makeup/eye-suite/eyeshadow`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.eyeSuite
                                          ?.slides?.[0]?.title || "Eye Shadow"}
                                      </Link>
                                      <Link
                                        href={`/${locale}/hub/makeup/eye-suite/eyeliner`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.eyeSuite
                                          ?.slides?.[3]?.title || "Eye Liner"}
                                      </Link>
                                      <Link
                                        href={`/${locale}/hub/makeup/eye-suite/mascara`}
                                        className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                        onClick={toggleMobileMenu}
                                      >
                                        {dict?.makeupSuites?.eyeSuite
                                          ?.slides?.[1]?.title || "Mascara"}
                                      </Link>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Accessories Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.accessories || "Accessories Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/accessories`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/accessories-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/accessories-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/accessories-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                <Link
                                  href={`/${locale}/hub/accessories/face-accessories-suite/earrings-try-on`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Earrings
                                </Link>
                                <Link
                                  href={`/${locale}/hub/accessories/neck-accessories-suite/necklaces`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Necklaces
                                </Link>
                                <Link
                                  href={`/${locale}/hub/accessories/hand-accessories-suite/bracelets`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Bracelets
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Hair Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.hair || "Hair Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/hair`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/hair-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/hair-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/hair-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                <Link
                                  href={`/${locale}/hub/hair/hair-dye`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Hair Color
                                </Link>
                                <Link
                                  href={`/${locale}/hub/hair`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Hair Style
                                </Link>
                                <Link
                                  href={`/${locale}/hub/hair`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Hair Care
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Nails Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.nails || "Nails Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/nails`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/nails-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/nails-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/nails-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                <Link
                                  href={`/${locale}/tech/nail-polish`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Nail Polish
                                </Link>
                                <Link
                                  href={`/${locale}/tech/press-on-nails`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Press-On Nails
                                </Link>
                                <Link
                                  href={`/${locale}/hub/nails`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Nail Art
                                </Link>
                                <Link
                                  href={`/${locale}/hub/nails`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Nail Care
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Lenses Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.lenses || "Lenses Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/lenses`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/lenses-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/lenses-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/lenses-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                <Link
                                  href={`/${locale}/hub/lenses/eye-color`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Contact Lenses
                                </Link>
                                <Link
                                  href={`/${locale}/hub/lenses/eye-color`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Colored Lenses
                                </Link>
                                <Link
                                  href={`/${locale}/hub/lenses/eye-color`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Eye Care
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Mix'nMatch Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.mixMatch || "Mix'nMatch Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/hub/mix-and-match`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/mix-match-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/mix-match-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/mix-match-hub" && (
                              <div className="animate-fadeIn ml-4 space-y-1">
                                <Link
                                  href={`/${locale}/hub/makeup/makeup-mix-and-match-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Makeup Mix'nMatch Suite
                                </Link>
                                <Link
                                  href={`/${locale}/hub/makeup/mix-and-match-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Accessories Mix'nMatch Suite
                                </Link>

                                <Link
                                  href={`/${locale}/hub/makeup/mix-and-match-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Makeup & Accessories Mix'nMatch Suite
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* AI Tech Gate */}
                    <div className="space-y-2">
                      <div
                        className="flex cursor-pointer items-center justify-between py-2"
                        onClick={() =>
                          togglePackagesNestedSubmenu("/ai-tech-gate")
                        }
                      >
                        <h4 className="font-oxanium text-sm font-semibold text-teal-400">
                          {dict?.interactiveShowcase?.tabs?.ai ||
                            "AI Tech Gate"}
                        </h4>
                        <svg
                          className={`h-4 w-4 transform text-teal-400/60 transition-transform duration-200 ${
                            packagesNestedActiveSubmenu === "/ai-tech-gate"
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {packagesNestedActiveSubmenu === "/ai-tech-gate" && (
                        <div className="animate-fadeIn space-y-2">
                          {/* Skin Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.skin || "Skin Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/tech/skin-insight`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/skin-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/skin-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/skin-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ai-tech/skin/skin-analysis`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.aiToolsData?.aiTechGate?.suites?.[0]
                                    ?.subSuites?.[0]?.items?.[0] ||
                                    "Skin Analysis"}
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-tech/skin/skin-tone-finder`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.aiToolsData?.aiTechGate?.suites?.[0]
                                    ?.subSuites?.[0]?.items?.[1] ||
                                    "Skin Tone Detection"}
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-tech/skin/skin-insights-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.aiToolsData?.aiTechGate?.suites?.[0]
                                    ?.subSuites?.[0]?.items?.[2] ||
                                    "Skin Condition Analysis"}
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Face Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.face || "Face Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/tech/face-analyser`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/face-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/face-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/face-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ai-tech/face/face-analyser-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Face Analyzer
                                </Link>
                                <Link
                                  href={`/${locale}/tech/personality-finder`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Personality Finder
                                </Link>
                              </div>
                            )}
                          </div>

                          <Link
                            href={`/${locale}/gate/ai-tech/luxe`}
                            className="block py-2 text-white/80 transition-colors hover:text-white"
                            onClick={toggleMobileMenu}
                          >
                            {dict?.hubs?.luxeLook || "Luxe Look"}
                          </Link>
                          <Link
                            href={`/${locale}/gate/ai-tech/luxe`}
                            className="block py-2 text-white/80 transition-colors hover:text-white"
                            onClick={toggleMobileMenu}
                          >
                            {dict?.hubs?.voiceCommand || "Voice Command Nav"}
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* AR Space Gate */}
                    <div className="space-y-2">
                      <div
                        className="flex cursor-pointer items-center justify-between py-2"
                        onClick={() =>
                          togglePackagesNestedSubmenu("/ar-home-gate")
                        }
                      >
                        <h4 className="font-oxanium text-sm font-semibold text-teal-400">
                          {dict?.interactiveShowcase?.tabs?.ar ||
                            "AR Space Gate"}
                        </h4>
                        <svg
                          className={`h-4 w-4 transform text-teal-400/60 transition-transform duration-200 ${
                            packagesNestedActiveSubmenu === "/ar-home-gate"
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {packagesNestedActiveSubmenu === "/ar-home-gate" && (
                        <div className="animate-fadeIn space-y-2">
                          {/* AR Home Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.arHome || "AR Home Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ar-home`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/ar-home-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/ar-home-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/ar-home-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-interior-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Room Preview
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-interior-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Space Planning
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-interior-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Virtual Staging
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Furniture Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.furniture || "Furniture Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-furniture`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/furniture-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/furniture-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/furniture-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-furniture`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Sofas
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-furniture`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Tables
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-furniture`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Chairs
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Decor Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.decor || "Decor Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-decor`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/decor-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/decor-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/decor-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-decor`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Artwork
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-decor`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Plants
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ar-home/ar-decor`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Lighting
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Visualization Tech Gate */}
                    <div className="space-y-2">
                      <div
                        className="flex cursor-pointer items-center justify-between py-2"
                        onClick={() =>
                          togglePackagesNestedSubmenu("/visualization-gate")
                        }
                      >
                        <h4 className="font-oxanium text-sm font-semibold text-teal-400">
                          {dict?.interactiveShowcase?.tabs?.visualization ||
                            "Visualization Tech Gate"}
                        </h4>
                        <svg
                          className={`h-4 w-4 transform text-teal-400/60 transition-transform duration-200 ${
                            packagesNestedActiveSubmenu ===
                            "/visualization-gate"
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {packagesNestedActiveSubmenu ===
                        "/visualization-gate" && (
                        <div className="animate-fadeIn space-y-2">
                          {/* Visualization Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.visualization ||
                                  "Visualization Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/visualization-tech`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/visualization-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu(
                                      "/visualization-hub",
                                    )
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu ===
                              "/visualization-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite/3d-view`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  360° View
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Zoom Feature
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Color Variants
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* 3D Models Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.models3D || "3D Models Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/visualization-tech`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu === "/3d-models-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu("/3d-models-hub")
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu === "/3d-models-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Interactive 3D
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  AR Preview
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  3D Configurator
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Product Spins Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.productSpins ||
                                  "Product Spins Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/product-spins-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu(
                                      "/product-spins-hub",
                                    )
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu ===
                              "/product-spins-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  180° Spin
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  360° Spin
                                </Link>
                                <Link
                                  href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Auto Rotate
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* AI Assistant Gate */}
                    <div className="space-y-2">
                      <div
                        className="flex cursor-pointer items-center justify-between py-2"
                        onClick={() =>
                          togglePackagesNestedSubmenu("/ai-assistant-gate")
                        }
                      >
                        <h4 className="font-oxanium text-sm font-semibold text-teal-400">
                          {dict?.interactiveShowcase?.tabs?.assistant ||
                            "AI Assistant Gate"}
                        </h4>
                        <svg
                          className={`h-4 w-4 transform text-teal-400/60 transition-transform duration-200 ${
                            packagesNestedActiveSubmenu === "/ai-assistant-gate"
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {packagesNestedActiveSubmenu === "/ai-assistant-gate" && (
                        <div className="animate-fadeIn space-y-2">
                          {/* AI Mirror Glam Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.aiMirrorGlam ||
                                  "AI Mirror Glam Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ai-assistant/ai-glam-assistant-suite`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/ai-mirror-glam-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu(
                                      "/ai-mirror-glam-hub",
                                    )
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu ===
                              "/ai-mirror-glam-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ai-assistant/ai-glam-assistant-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Virtual Mirror
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-assistant/ai-glam-assistant-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Glam Analysis
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-assistant/ai-glam-assistant-suite`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Beauty Tips
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* AI Chat Assistant Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.aiChatAssistant ||
                                  "AI Chat Assistant Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ai-assistant`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/ai-chat-assistant-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu(
                                      "/ai-chat-assistant-hub",
                                    )
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu ===
                              "/ai-chat-assistant-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ai-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Smart Chat
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Context Aware
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Multi Language
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* AI Voice Assistant Hub */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between py-2">
                              <span className="font-oxanium text-sm font-medium text-white/90">
                                {dict?.hubs?.aiVoiceAssistant ||
                                  "AI Voice Assistant Hub"}
                              </span>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/${locale}/gate/ai-powered-assistant`}
                                  className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
                                  onClick={toggleMobileMenu}
                                >
                                  {dict?.buttons?.explore || "Explore"}
                                </Link>
                                <svg
                                  className={`h-4 w-4 transform cursor-pointer text-white/60 transition-transform duration-200 ${
                                    deepNestedActiveSubmenu ===
                                    "/ai-voice-assistant-hub"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  onClick={() =>
                                    toggleDeepNestedSubmenu(
                                      "/ai-voice-assistant-hub",
                                    )
                                  }
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </div>
                            </div>
                            {deepNestedActiveSubmenu ===
                              "/ai-voice-assistant-hub" && (
                              <div className="animate-fadeIn space-y-1">
                                <Link
                                  href={`/${locale}/gate/ai-powered-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Voice Commands
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-powered-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Speech Recognition
                                </Link>
                                <Link
                                  href={`/${locale}/gate/ai-powered-assistant`}
                                  className="block py-1 text-xs text-white/70 transition-colors hover:text-white"
                                  onClick={toggleMobileMenu}
                                >
                                  Voice Navigation
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Pricing Plans */}
                    <div className="space-y-2">
                      <Link
                        href={`/${locale}/pricing`}
                        className="block py-2 text-white/80 transition-colors hover:text-white"
                        onClick={toggleMobileMenu}
                      >
                        Pricing Plans
                      </Link>
                      <Link
                        href={`/${locale}/pricing`}
                        className="block py-2 text-white/80 transition-colors hover:text-white"
                        onClick={toggleMobileMenu}
                      >
                        Subscription Options
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* AI Tools */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/ai-tools")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => stripLocale(i.href) === "/ai-tools")?.label || dict?.navbar?.navItems?.[1]?.label || "AI Tools"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${mobileActiveSubmenu === "/ai-tools" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/ai-tools" && (
                  <div className="animate-fadeIn space-y-3">
                    {Object.keys(aiToolsData).map((hubName) => {
                      const hubData = (aiToolsData as any)[hubName];
                      const gatePath = getHubPath(hubData.title);
                      return (
                        <div key={hubName} className="space-y-2">
                          <Link href={`/${locale}/gate${gatePath}`} className="font-oxanium block text-sm font-semibold text-teal-400" onClick={toggleMobileMenu}>
                            {hubData.title}
                          </Link>
                          <div className="ml-4 space-y-1">
                            {hubData.suites?.map((suite: any, i: number) => (
                              <Link
                                key={i}
                                href={`/${locale}${stripLocale(suite.link || "")}`}
                                className="block py-1 text-xs text-white/70 hover:text-white"
                                onClick={toggleMobileMenu}
                              >
                                {suite.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Services */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/services")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => stripLocale(i.href) === "/services")?.label || "Services"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${mobileActiveSubmenu === "/services" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/services" && (
                  <div className="animate-fadeIn space-y-1">
                    {(dict?.navbar?.dropdowns?.services || mobileServicesConfig.map((c) => c.label)).map((label: string, idx: number) => {
                      const config = mobileServicesConfig[idx] ?? mobileServicesConfig[0] ?? { route: "/services", label: "" };
                      return (
                        <Link
                          key={idx}
                          href={`/${locale}${config.route}`}
                          className="block py-2 text-sm text-white/80 hover:text-white"
                          onClick={toggleMobileMenu}
                        >
                          {typeof label === "string" ? label : (label as any)?.name ?? config.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Solutions */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/solutions")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => stripLocale(i.href) === "/solutions")?.label || "Solutions"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${mobileActiveSubmenu === "/solutions" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/solutions" && (
                  <div className="animate-fadeIn space-y-1">
                    {(dict?.navbar?.dropdowns?.solutions || mobileSolutionsConfig.map((c) => c.label)).map((label: string, idx: number) => {
                      const config = mobileSolutionsConfig[idx] ?? mobileSolutionsConfig[0] ?? { route: "/solutions", label: "" };
                      return (
                        <Link
                          key={idx}
                          href={`/${locale}${config.route}`}
                          className="block py-2 text-sm text-white/80 hover:text-white"
                          onClick={toggleMobileMenu}
                        >
                          {typeof label === "string" ? label : (label as any)?.name ?? config.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Technologies */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/technologies")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => stripLocale(i.href) === "/technologies")?.label || "Technologies"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${mobileActiveSubmenu === "/technologies" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/technologies" && (
                  <div className="animate-fadeIn space-y-1">
                    {(dict?.navbar?.dropdowns?.technologies || []).map((tech: any, idx: number) => (
                      <Link
                        key={idx}
                        href={`/${locale}${tech.link || "/technologies"}`}
                        className="block py-2 text-sm text-white/80 hover:text-white"
                        onClick={toggleMobileMenu}
                      >
                        {tech.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* About Us */}
              <div className="mb-2">
                <Link
                  href={`/${locale}/about`}
                  className="font-oxanium block rounded-lg py-3 text-lg font-medium text-white transition-colors hover:bg-white/5"
                  onClick={toggleMobileMenu}
                >
                  {navItems.find((i: any) => stripLocale(i.href) === "/about")?.label || "About Us"}
                </Link>
                <div className="my-2 h-px bg-white/40"></div>
              </div>

              {/* Packages */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/packages")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => stripLocale(i.href) === "/packages")?.label || "Packages"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${mobileActiveSubmenu === "/packages" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/packages" && (
                  <div className="animate-fadeIn space-y-2">
                    <Link href={`/${locale}/pricing`} className="block py-2 text-sm font-medium text-teal-400 hover:text-teal-300" onClick={toggleMobileMenu}>
                      Pricing Plans
                    </Link>
                    <Link href={`/${locale}/pricing`} className="block py-2 text-sm text-white/80 hover:text-white" onClick={toggleMobileMenu}>
                      Subscription Options
                    </Link>
                    {(dict?.packagesData?.gates || []).map((gate: any, gi: number) => (
                      <Link
                        key={gi}
                        href={`/${locale}/pricing?type=${(gate.name || "").replace(/\s+/g, "")}`}
                        className="block py-1 text-xs text-white/70 hover:text-white"
                        onClick={toggleMobileMenu}
                      >
                        {gate.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Demo Store - Gradient Text */}
              <div className="mb-2">
                <Link
                  href={`/${locale}/demo-store`}
                  className="font-oxanium block rounded-lg bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text py-3 text-lg font-medium text-transparent transition-all duration-300 hover:bg-white/5 hover:from-teal-300 hover:to-orange-300"
                  onClick={toggleMobileMenu}
                >
                  {navItems.find((i: any) => stripLocale(i.href) === "/demo-store")?.label || navItems[7]?.label || "Demo Store"}
                </Link>
                <div className="my-2 h-px bg-white/40"></div>
              </div>

              {/* Language (mobile) */}
              <div className="mb-2">
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg py-3 transition-colors hover:bg-white/5"
                  onClick={() => toggleMobileSubmenu("/language")}
                >
                  <span className="font-oxanium text-lg font-medium text-white">
                    {navItems.find((i: any) => i.href === "#")?.label || "Language"}
                  </span>
                  <svg
                    className={`h-5 w-5 transform text-white/60 transition-transform duration-200 ${
                      mobileActiveSubmenu === "/language" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                <div className="my-2 h-px bg-white/40"></div>
                {mobileActiveSubmenu === "/language" && (
                  <div className="animate-fadeIn space-y-2">
                    <button
                      onClick={() => {
                        toggleLanguage();
                        toggleMobileMenu();
                      }}
                      className="block w-full py-2 text-left text-white/80 transition-colors hover:text-white"
                    >
                      {currentLang === "en" ? "العربية" : "English"}
                    </button>
                  </div>
                )}
              </div>

              {/* Login */}
              <div className="mb-2">
                {!isAuthPage && !isPaymentPage && (
                  <Link
                    href={`/${locale}/auth`}
                    className="font-oxanium block rounded-lg py-3 text-lg font-medium text-white transition-colors hover:bg-white/5 hover:text-teal-400"
                    onClick={toggleMobileMenu}
                  >
                    {navItems.find((i: any) => stripLocale(i.href) === "/auth")?.label || dict?.navbar?.login || "Login"}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="bg-opacity-50 fixed inset-0 z-40 bg-black lg:hidden"
          onClick={toggleMobileMenu}
        ></div>
      )}
    </div>
  );
};

export default NovaGatesNavbar;
