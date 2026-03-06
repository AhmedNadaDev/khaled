const COMMON_TOOLS = {
  title: "Tools",
  subtitle: "Available in all plans and technologies",
  items: [
    { name: "Before / After" },
    { name: "Take Photo" },
    { name: "Download Photo" },
    { name: "Upload Photo or Video or Model" },
    { name: "Share Photo or Video" },
    { name: "Screen Recording" },
    { name: "Reset Option" },
    { name: "Flip Camera" },
    { name: "Full Screen View" },
  ],
};

const COMMON_SERVICES_REQUEST = {
  title: "On-Demand Services",
  subtitle: "Available upon request",
  items: [{ name: "SDK & Plugin Licenses" }, { name: "White Label Service" }],
};

const ENTERPRISE_SERVICES = {
  title: "On-Demand Services",
  subtitle: "Available on Enterprise Plan",
  items: [{ name: "SDK & Plugin Licenses" }, { name: "White Label Service" }],
};

export interface PricingConfigItem {
  badgeText: string;
  title: string;
  subtitle: string;
  pricing: {
    monthly: { basic: string; pro: string };
    yearly: { basic: string; pro: string };
  };
  tableData: {
    title: string;
    planNames: string[];
    sections: {
      title: string;
      features: { name: string; values: (string | number | boolean)[] }[];
    }[];
  };
  toolsData: typeof COMMON_TOOLS;
  servicesData: { title: string; subtitle: string; items: { name: string }[] };
}

export const PRICING_CONFIG: Record<string, PricingConfigItem> = {
  VisualizationTech: {
    badgeText: "Gate",
    title: "Visualization Gate",
    subtitle: "Complete visualization ecosystem for your products",
    pricing: {
      monthly: { basic: "299", pro: "599" },
      yearly: { basic: "2,990", pro: "5,990" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "Enterprise"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 3, 5] },
            { name: "3D View", values: [true, true, true] },
            { name: "AR Viewer", values: [true, true, true] },
            { name: "360° Spin", values: [false, true, true] },
            { name: "Virtual Photography", values: [false, false, true] },
            { name: "Integrated SKUs", values: [100, 500, "By Request"] },
            {
              name: "View Sessions",
              values: ["10,000", "50,000", "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  ProductVisualizationSuite: {
    badgeText: "Suite",
    title: "Product Visualization",
    subtitle: "Cutting-edge visualization technology",
    pricing: {
      monthly: { basic: "104", pro: "198" },
      yearly: { basic: "1,040", pro: "1,980" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "3D View", values: [true, true, true] }, //
            { name: "Integrated SKUs", values: [50, 100, "By Request"] }, //
            {
              name: "Try-on Sessions",
              values: ["5,000", "10,000", "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] }, //
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] }, //
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: {
      title: "Tools",
      subtitle: "Available in all plans and technologies",
      items: [
        { name: "Before / After" },
        { name: "Take Photo" },
        { name: "Download Photo" },
        { name: "Reset Option" },
        { name: "Flip Camera" },
        { name: "Full Screen View" },
        { name: "Share Photo or Video" },
        { name: "Screen Recording" },
      ],
    },
    servicesData: COMMON_SERVICES_REQUEST,
  },
  "3dViewTechnology": {
    badgeText: "Technology",
    title: "3D View Technology",
    subtitle: "3D View technology for Products",
    pricing: {
      monthly: { basic: "299", pro: "599" },
      yearly: { basic: "2,990", pro: "5,990" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "3D View Technology", values: [true, true, true] },
            { name: "Integrated SKUs", values: [50, 100, "By Request"] },
            {
              name: "3D View Sessions",
              values: ["5,000", "20,000", "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  Makeup: {
    badgeText: "Hub",
    title: "Makeup Hub",
    subtitle: "Virtual try-on technology for Makeup",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [6, 9, 14] },
            { name: "Lip Shade VTO", values: [true, true, true] },
            { name: "Lip Contour VTO", values: [false, true, true] },
            { name: "Lip Plump VTO", values: [false, false, true] },
            { name: "Eyebrows VTO", values: [false, true, true] },
            { name: "Eye Shadow VTO", values: [true, true, true] },
            { name: "Eyeliner VTO", values: [true, true, true] },
            { name: "Lashes VTO", values: [false, true, true] },
            { name: "Mascara VTO", values: [true, true, true] },
            { name: "Foundation VTO", values: [false, false, true] },
            { name: "Concealer VTO", values: [false, false, true] },
            { name: "Blusher VTO", values: [true, true, true] },
            { name: "Contour VTO", values: [false, false, true] },
            { name: "Highlighter VTO", values: [false, true, true] },
            { name: "Bronzer VTO", values: [false, false, true] },
            { name: "Integrated SKUs", values: [250, 500, "By Request"] },
            {
              name: "Try-on Sessions",
              values: ["20,000", "100,000", "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  Lip: {
    badgeText: "Suite",
    title: "Lips Suite",
    subtitle: "Virtual try-on technology for lip colors and shades",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 2, 3] },
            { name: "Lip Shade VTO", values: [true, true, true] },
            { name: "Lip Contour VTO", values: [true, true, true] },
            { name: "Lip Plump VTO", values: [false, true, true] },
            { name: "Integrated SKUs", values: [120, 250, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 20000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  LipShade: {
    badgeText: "Technology",
    title: "Lip Shade VTO",
    subtitle: "Virtual try-on technology for Lip Shades",
    pricing: {
      monthly: { basic: "66", pro: "125" },
      yearly: { basic: "66", pro: "125" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Lip Shade VTO", values: [true, true, true] },
            {
              name: "Color Type",
              values: ["One", "One, Dual", "One, Dual, Ombre"],
            },
            {
              name: "Textures",
              values: [
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  LipContour: {
    badgeText: "Technology",
    title: "Lip Contour VTO",
    subtitle: "Virtual try-on technology for Lip Contour",
    pricing: {
      monthly: { basic: "66", pro: "125" },
      yearly: { basic: "66", pro: "125" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Lip Contour VTO", values: [true, true, true] },
            {
              name: "Color Type",
              values: ["One", "One, Dual", "One, Dual, Ombre"],
            },
            {
              name: "Textures",
              values: [
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
                "Matte, Shimmer, Glossy, Satin, Metallic, Sheer",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  LipPlump: {
    badgeText: "Technology",
    title: "Lip Plump VTO",
    subtitle: "Virtual try-on technology for Lip Plump",
    pricing: {
      monthly: { basic: "66", pro: "125" },
      yearly: { basic: "66", pro: "125" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Lip Plump VTO", values: [true, true, true] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  EyeSuiteVTO: {
    badgeText: "Suite",
    title: "Eyes Suite",
    subtitle: "Virtual try-on technology for Eyes Makeup",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [3, 4, 5] },
            { name: "Eye Shade VTO", values: [true, true, true] },
            {
              name: "Colors",
              values: [0, "One, Dual", "One, Dual, Tri, Quad, Penta"],
            },
            { name: "Shapes", values: [0, 8, 19] },
            { name: "Eyebrows VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 7, 14] },
            { name: "Intensity Bar", values: [false, false, true] },
            { name: "Eyeliner VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 7, 14] },
            { name: "Lashes VTO", values: [false, true, true] },
            { name: "Shapes", values: [0, 3, 7] },
            { name: "Mascara VTO", values: [true, false, true] },
            { name: "Integrated SKUs", values: [120, 300, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 25000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  EyebrowVTO: {
    badgeText: "Technology",
    title: "Eyebrow VTO",
    subtitle: "Virtual try-on technology for Eyebrow",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Eyebrow VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 7, 14] },
            { name: "Intensity Bar", values: [false, false, true] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  EyelinerVTO: {
    badgeText: "Technology",
    title: "Eyeliner VTO",
    subtitle: "Virtual try-on technology for Eyeliner",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Eyeliner VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 7, 14] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  EyeshadowVTO: {
    badgeText: "Technology",
    title: "Eyeshadow VTO",
    subtitle: "Virtual try-on technology for Eyeshadow",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Eyeshadow VTO", values: [true, true, true] },
            {
              name: "Colors",
              values: ["One", "One, Dual", "One, Dual, Tri, Quad, Penta"],
            },
            { name: "Shapes", values: [4, 8, 19] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  MascaraVTO: {
    badgeText: "Technology",
    title: "Mascara VTO",
    subtitle: "Virtual try-on technology for Mascara",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Mascara VTO", values: [true, true, true] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  LashesVTO: {
    badgeText: "Technology",
    title: "Lashes VTO",
    subtitle: "Virtual try-on technology for Lashes",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Lashes VTO", values: [true, true, true] },
            { name: "Shapes", values: [2, 5, 7] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  Face: {
    badgeText: "Suite",
    title: "Face Suite",
    subtitle: "Virtual try-on technology for Face Makeup",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 4, 6] },
            { name: "Foundation VTO", values: [true, true, true] },
            { name: "Concealer VTO", values: [false, true, true] },
            { name: "Blusher VTO", values: [true, true, true] },
            { name: "Contour VTO", values: [false, false, true] },
            { name: "Highlighter VTO", values: [false, true, true] },
            { name: "Bronzer VTO", values: [false, false, true] },
            { name: "Integrated SKUs", values: [120, 300, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 30000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  FoundationVTO: {
    badgeText: "Technology",
    title: "Foundation VTO",
    subtitle: "Virtual try-on technology for Foundation",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Foundation VTO", values: [true, true, true] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  BlusherVTO: {
    badgeText: "Technology",
    title: "Blusher VTO",
    subtitle: "Virtual try-on technology for Blusher",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Blusher VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 3, 5] },
            {
              name: "Textures",
              values: [
                "Matte, Shimmer, Glossy",
                "Matte, Shimmer, Glossy",
                "Matte, Shimmer, Glossy",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  ConcealerVTO: {
    badgeText: "Technology",
    title: "Concealer VTO",
    subtitle: "Virtual try-on technology for Concealer",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Concealer VTO", values: [true, true, true] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  ContourVTO: {
    badgeText: "Technology",
    title: "Contour VTO",
    subtitle: "Virtual try-on technology for Face Countour",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Contour VTO", values: [true, true, true] },
            { name: "Colors", values: ["One", "One, Dual", "One, Dual"] },
            { name: "Shapes", values: [1, 6, 6] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  HighlighterVTO: {
    badgeText: "Technology",
    title: "Highlighter VTO",
    subtitle: "Virtual try-on technology for Highlighter",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Highlighter VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 2, 4] },
            {
              name: "Textures",
              values: [
                "Matte, Shimmer, Metallic",
                "Matte, Shimmer, Metallic",
                "Matte, Shimmer, Metallic",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  BronzerVTO: {
    badgeText: "Technology",
    title: "Bronzer VTO",
    subtitle: "Virtual try-on technology for Bronzer",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Bronzer VTO", values: [true, true, true] },
            { name: "Shapes", values: [1, 3, 5] },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            { name: "Try-on Sessions", values: [1750, 6500, "By Request"] },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  HeadAccessories: {
    badgeText: "Suite",
    title: "Head Accessories Suite",
    subtitle: "Virtual try-on technologies for head accessories",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 3, 3] },
            { name: "Headbands VTO", values: [true, true, true] },
            { name: "Hats VTO", values: [true, true, true] },
            { name: "Tiaras VTO", values: [false, true, true] },
            {
              name: "Digitization",
              values: ["By Request", "By Request", "By Request"],
            },
            { name: "Integrated SKUs", values: [150, 250, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [7500, 15000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  FaceAccessories: {
    badgeText: "Suite",
    title: "Face Accessories Suite",
    subtitle: "Virtual try-on technologies for face Accessories",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 3, 3] },
            { name: "Sunglasses VTO", values: [true, true, true] },
            { name: "Glasses VTO", values: [false, true, true] },
            { name: "Earrings VTO", values: [true, true, true] },
            {
              name: "Digitization",
              values: ["By Request", "By Request", "By Request"],
            },
            { name: "Integrated SKUs", values: [300, 600, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [10000, 30000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  HandAccessories: {
    badgeText: "Suite",
    title: "Hand Accessories Suite",
    subtitle: "Virtual try-on technologies for Hand accessories.",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [2, 3, 4] },
            { name: "Watches VTO", values: [true, true, true] },
            { name: "Bracelets VTO", values: [true, true, true] },
            { name: "Bangles VTO", values: [false, false, true] },
            { name: "Rings VTO", values: [false, true, true] },
            {
              name: "Digitization",
              values: ["By Request", "By Request", "By Request"],
            },
            { name: "Integrated SKUs", values: [100, 200, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 25000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  SmartMirrorLipsGlam: {
    badgeText: "Technology",
    title: "Smart Mirror Lips Glam",
    subtitle: "Virtual try-on technology for Lips Makeup products",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Smart Mirror Lips Glam", values: [true, true, true] },
            {
              name: "Voice Commands",
              values: [
                "Basic (20+ commands)",
                "Full library (50+ commands)",
                "Custom voice workflows",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 20000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  SmartMirrorLensesGlam: {
    badgeText: "Technology",
    title: "Smart Mirror Lenses Glam",
    subtitle: "Virtual try-on technology for Eye Lenses",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            {
              name: "Smart Mirror Lenses Glam",
              values: [true, true, true],
            },
            {
              name: "Voice Commands",
              values: [
                "Basic (20+ commands)",
                "Full library (50+ commands)",
                "Custom voice workflows",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 2000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  SmartMirrorHairGlam: {
    badgeText: "Technology",
    title: "Smart Mirror Hair Glam",
    subtitle: "Virtual try-on technology for Hair products",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Smart Mirror Hair Glam", values: [true, true, true] },
            {
              name: "Voice Commands",
              values: [
                "Basic (20+ commands)",
                "Full library (50+ commands)",
                "Custom voice workflows",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 2000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  SmartMirrorFaceGlam: {
    badgeText: "Technology",
    title: "Smart Mirror Face Glam",
    subtitle: "Virtual try-on technology for Face Makeup products",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Smart Mirror Face Glam", values: [true, true, true] },
            {
              name: "Voice Commands",
              values: [
                "Basic (20+ commands)",
                "Full library (50+ commands)",
                "Custom voice workflows",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 2000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
  SmartMirrorEyesGlam: {
    badgeText: "Technology",
    title: "Smart Mirror Eyes Glam",
    subtitle: "Virtual try-on technology for Eye Makeup products",
    pricing: {
      monthly: { basic: "251", pro: "522" },
      yearly: { basic: "2,510", pro: "5,220" },
    },
    tableData: {
      title: "Features & Inclusions",
      planNames: ["Basic", "Pro", "All Inclusive Plan"],
      sections: [
        {
          title: "Overview",
          features: [
            { name: "Technologies", values: [1, 1, 1] },
            { name: "Smart Mirror Eyes Glam", values: [true, true, true] },
            {
              name: "Voice Commands",
              values: [
                "Basic (20+ commands)",
                "Full library (50+ commands)",
                "Custom voice workflows",
              ],
            },
            { name: "Integrated SKUs", values: [30, 60, "By Request"] },
            {
              name: "Try-on Sessions",
              values: [5000, 2000, "By Request"],
            },
            { name: "Language", values: [1, 1, 2] },
          ],
        },
        {
          title: "Systems",
          features: [
            { name: "Admin Accounts", values: [1, 3, 10] },
            { name: "Domains", values: [1, 1, "By Request"] },
            { name: "Business Insights", values: [false, true, true] },
          ],
        },
        {
          title: "Support",
          features: [
            { name: "Email Support", values: [true, true, true] },
            { name: "AI Agent Support", values: [false, true, true] },
            { name: "Live Ticketing", values: [true, true, true] },
            { name: "24/7 Live Support", values: [false, false, true] },
          ],
        },
      ],
    },
    toolsData: COMMON_TOOLS,
    servicesData: COMMON_SERVICES_REQUEST,
  },
};

export const DEFAULT_PRICING_DATA: PricingConfigItem = {
  badgeText: "Suite",
  title: "Lips Suite",
  subtitle: "Virtual try-on technology for lip colors and shades",
  pricing: {
    monthly: { basic: "251", pro: "522" },
    yearly: { basic: "2,510", pro: "5,220" },
  },
  tableData: {
    title: "Features & Inclusions",
    planNames: ["Basic", "Pro", "All Inclusive Plan"],
    sections: [
      {
        title: "Overview",
        features: [
          { name: "Technologies", values: [6, 9, 14] },
          { name: "Eyebrow VTO", values: [true, true, true] },
          { name: "Shapes", values: ["-", "1", "3"] },
          { name: "Intensity Bar", values: [false, false, true] },
          { name: "Integrated SKUs", values: [250, 500, "By Request"] },
          { name: "Try- on Sessions", values: ["20k", "50k", "By Request"] },
          { name: "Language", values: [1, 1, 3] },
        ],
      },
      {
        title: "Systems",
        features: [
          { name: "Admin Accounts", values: [1, 2, 5] },
          { name: "Domains", values: [1, 1, "By Request"] },
          { name: "Business Insights", values: [false, true, true] },
        ],
      },
      {
        title: "Support",
        features: [
          { name: "Email Support", values: [true, true, true] },
          { name: "AI Agent Support", values: [false, true, true] },
          { name: "Live Ticketing", values: [true, true, true] },
          { name: "24/7 Live Support", values: [false, false, true] },
        ],
      },
    ],
  },
  toolsData: COMMON_TOOLS,
  servicesData: ENTERPRISE_SERVICES,
};
