"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface NecklacesPageClientProps {
  dict: any;
  locale: string;
}

const NecklacesPageClient = ({ dict, locale }: NecklacesPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Necklaces VTO</h1>
          <p className="text-xl text-gray-300">Try on different necklace styles and lengths</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Various necklace lengths</li>
              <li>Different chain styles</li>
              <li>Pendant combinations</li>
              <li>Material variations</li>
              <li>Perfect draping simulation</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default NecklacesPageClient;
