"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface WayfinderAppPageClientProps {
  dict: any;
  locale: string;
}

const WayfinderAppPageClient = ({ dict, locale }: WayfinderAppPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Wayfinder App</h1>
          <p className="text-xl text-gray-300">Navigation and wayfinding solutions for enhanced user experience</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Indoor navigation</li>
              <li>AR-powered directions</li>
              <li>Real-time location tracking</li>
              <li>Interactive maps</li>
              <li>Accessibility features</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Use Cases</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Shopping malls</li>
              <li>Airports and transit hubs</li>
              <li>Hospitals and healthcare facilities</li>
              <li>Universities and campuses</li>
              <li>Large office buildings</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default WayfinderAppPageClient;
