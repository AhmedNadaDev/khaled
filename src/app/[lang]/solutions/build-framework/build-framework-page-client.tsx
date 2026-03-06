"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface BuildFrameworkPageClientProps {
  dict: any;
  locale: string;
}

const BuildFrameworkPageClient = ({ dict, locale }: BuildFrameworkPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Build Framework</h1>
          <p className="text-xl text-gray-300">Robust framework solutions for scalable applications</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Framework Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Modular architecture design</li>
              <li>Scalable infrastructure</li>
              <li>API-first development</li>
              <li>Microservices integration</li>
              <li>Cloud-native deployment</li>
              <li>Performance optimization</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Technology Stack</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Modern JavaScript frameworks</li>
              <li>Container orchestration</li>
              <li>Database optimization</li>
              <li>Caching strategies</li>
              <li>Security implementations</li>
              <li>Monitoring and logging</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BuildFrameworkPageClient;
