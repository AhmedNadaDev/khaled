"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface SolutionsPageClientProps {
  dict: any;
  locale: string;
}

const SolutionsPageClient = ({ dict, locale }: SolutionsPageClientProps) => {
  const solutions = [
    {
      title: "Solution for Accessories Brand",
      description: "Comprehensive solutions for accessories brands to enhance customer experience and boost sales",
      link: "/solutions/accessories-brand"
    },
    {
      title: "Solution for Beauty Brand", 
      description: "Advanced beauty technology solutions to help beauty brands engage customers and increase conversions",
      link: "/solutions/beauty-brand"
    },
    {
      title: "Solution for Ecommerce",
      description: "Complete ecommerce solutions to transform your online shopping experience",
      link: "/solutions/ecommerce"
    },
    {
      title: "Solution for Interior and Decor",
      description: "Innovative interior and decor solutions for immersive customer experiences",
      link: "/solutions/interior-decor"
    },
    {
      title: "Build Multimedia",
      description: "Create engaging multimedia experiences for your brand",
      link: "/solutions/build-multimedia"
    },
    {
      title: "Build Framework",
      description: "Robust framework solutions for scalable applications",
      link: "/solutions/build-framework"
    },
    {
      title: "Build Blockchain",
      description: "Secure blockchain solutions for modern applications",
      link: "/solutions/build-blockchain"
    },
    {
      title: "Wayfinder App",
      description: "Navigation and wayfinding solutions for enhanced user experience",
      link: "/solutions/wayfinder-app"
    }
  ];

  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Solutions</h1>
          <p className="text-xl text-gray-300">Explore our comprehensive solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
              <h3 className="text-xl font-bold text-white mb-3">{solution.title}</h3>
              <p className="text-gray-300 mb-4">{solution.description}</p>
              <a 
                href={solution.link}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default SolutionsPageClient;
