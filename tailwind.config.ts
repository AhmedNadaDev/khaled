import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    extend: {
      screens: {
        xs: "375px", // Extra-small
        sm: "640px", // Small
        md: "768px", // Medium
        slg: "860px", // Small Large
        lg: "1025px", // Large
        xl: "1280px", // Extra-large
        "2xl": "1440px", // Double-extra-large
        "3xl": "1920px", // Triple-extra-large
        "4xl": "2560px", // Quadruple-extra-large
      },
      fontFamily: {
        montserrat: ["Montserrat", "ui-sans-serif", "system-ui", "sans-serif"],
        oxanium: ["Oxanium", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        nova: {
          purple: "hsl(var(--nova-purple))",
          "gray-light": "hsl(var(--nova-gray-light))",
          "gray-bg": "hsl(var(--nova-gray-bg))",
          yellow: "hsl(var(--nova-yellow))",
        },
        "nova-dark": "#0C111D",
        "nova-blue": "#0B4884",
        "nova-border": "#304579",
        "nova-text-light": "#FAFAFA",
        "nova-text-medium": "#ECECED",
        "nova-text-gray": "#94969C",
        "nova-glass": "rgba(12, 17, 29, 0.10)",
      },
      backgroundImage: {
        "nova-gradient":
          "linear-gradient(90deg, #62B5D1 0.11%, #7CF79D 24.58%, #F7EC6F 50.96%, #F19648 72.07%, #A44C58 99.9%)",
        "nova-gradient-reverse":
          "linear-gradient(270deg, #62B5D1 0.11%, #7CF79D 24.58%, #F7EC6F 50.96%, #F19648 72.07%, #A44C58 99.9%)",
        "hero-bg": "url('/images/background-home.png')",
        "pricing-bg": "url('/images/pricing-bg.png')",
        "gate-plans": "url('/images/gate-plans.png')",
        "gradient-suite":
          "linear-gradient(89.87deg, #62B5D1 -129.98%, #7CF79D -13.57%, #F7EC6F 111.96%, #D35107 246.62%, #A44C58 344.76%)",
        "green-border-grad":
          "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23.01%, #18FEAD 50.02%, #08FED5 70.03%, #02FEE4 80.04%)",
        "metallic-border-grad":
          "linear-gradient(89.88deg, #61646C 0.11%, #94969C 27.93%, #FAFAFA 49.04%, #94969C 75.43%, #61646C 99.9%)",
        "dark-fade-overlay":
          "linear-gradient(0deg, rgba(12, 17, 29, 0) 0%, #0C111D 55.49%)",
      },
      backdropBlur: {
        nova: "17.92px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        "suite-outer":
          "0px 2px 4px rgba(0, 0, 0, 0.5), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
        "suite-inner":
          "inset 0px -2px 4px rgba(0, 0, 0, 0.5), inset 0px 1px 1px rgba(255, 255, 255, 0.15)",
        "card-glow":
          "0 0 10px rgba(0, 0, 0, 0.5), inset 0 0 5px rgba(255,255,255,0.1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "infinite-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "infinite-scroll": "infinite-scroll 25s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
