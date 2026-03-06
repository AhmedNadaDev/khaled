"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface NeckAccessoriesSuitePageClientProps {
  dict: any;
  locale: string;
}

const NeckAccessoriesSuitePageClient = ({ dict, locale }: NeckAccessoriesSuitePageClientProps) => {
  const neckAccessories = [
    {
      title: "Chokers",
      description: "Virtual try-on for chokers and neck accessories",
      link: "/hub/accessories/neck-accessories-suite/chokers"
    },
    {
      title: "Necklaces", 
      description: "Try on different necklace styles and lengths",
      link: "/hub/accessories/neck-accessories-suite/necklaces"
    },
    {
      title: "Scarves",
      description: "Virtual scarf styling and draping",
      link: "/hub/accessories/neck-accessories-suite/scarves"
    },
    {
      title: "Pendants",
      description: "Mix and match pendants with different chains",
      link: "/hub/accessories/neck-accessories-suite/pendants"
    }
  ];

  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Neck Accessories Suite</h1>
          <p className="text-xl text-gray-300">Complete virtual try-on solutions for neck accessories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {neckAccessories.map((accessory, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <h3 className="text-xl font-bold text-white mb-3">{accessory.title}</h3>
              <p className="text-gray-300 mb-4">{accessory.description}</p>
              <a 
                href={accessory.link}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Try Now
              </a>
            </div>
          ))}
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default NeckAccessoriesSuitePageClient;