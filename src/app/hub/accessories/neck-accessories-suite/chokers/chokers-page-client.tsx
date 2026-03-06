"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface ChokersPageClientProps {
  dict: any;
  locale: string;
}

const ChokersPageClient = ({ dict, locale }: ChokersPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Chokers VTO</h1>
          <p className="text-xl text-gray-300">Virtual try-on for chokers and neck accessories</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Real-time choker try-on</li>
              <li>Multiple styles and materials</li>
              <li>Perfect fit adjustment</li>
              <li>Color and texture variations</li>
              <li>Social sharing options</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">How It Works</h2>
            <ol className="list-decimal list-inside text-gray-300 space-y-2">
              <li>Upload your photo or use live camera</li>
              <li>Select your preferred choker style</li>
              <li>Adjust fit and positioning</li>
              <li>Try different colors and materials</li>
              <li>Save and share your look</li>
            </ol>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ChokersPageClient;
