"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface InteriorDecorPageClientProps {
  dict: any;
  locale: string;
}

const InteriorDecorPageClient = ({ dict, locale }: InteriorDecorPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Solution for Interior and Decor</h1>
          <p className="text-xl text-gray-300">Innovative interior and decor solutions for immersive customer experiences</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>3D room visualization</li>
              <li>AR furniture placement</li>
              <li>Virtual room tours</li>
              <li>Color and material simulation</li>
              <li>Space planning tools</li>
              <li>Lighting simulation</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Applications</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Furniture stores</li>
              <li>Interior design studios</li>
              <li>Real estate agencies</li>
              <li>Home improvement retailers</li>
              <li>Architecture firms</li>
              <li>Property developers</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default InteriorDecorPageClient;
