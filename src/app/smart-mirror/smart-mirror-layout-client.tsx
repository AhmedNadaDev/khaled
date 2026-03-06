"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import { createContext, useContext } from "react";

interface SmartMirrorLayoutClientProps {
  children: React.ReactNode;
  dict: any;
  locale: string;
}

const SmartMirrorContext = createContext<{ dict: any; locale: string } | null>(null);

export const useSmartMirrorContext = () => {
  const context = useContext(SmartMirrorContext);
  if (!context) {
    throw new Error("useSmartMirrorContext must be used within SmartMirrorLayoutClient");
  }
  return context;
};

const SmartMirrorLayoutClient = ({ children, dict, locale }: SmartMirrorLayoutClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <SmartMirrorContext.Provider value={{ dict, locale }}>
      <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
        <div className="absolute inset-0 w-full h-full">
          <NovaGatesNavbar dict={dict} />
        </div>
        {children}
        <Footer dict={dict} />
      </div>
    </SmartMirrorContext.Provider>
  );
};

export default SmartMirrorLayoutClient;
