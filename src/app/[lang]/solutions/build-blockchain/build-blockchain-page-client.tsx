"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface BuildBlockchainPageClientProps {
  dict: any;
  locale: string;
}

const BuildBlockchainPageClient = ({ dict, locale }: BuildBlockchainPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Build Blockchain</h1>
          <p className="text-xl text-gray-300">Secure blockchain solutions for modern applications</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Blockchain Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Decentralized architecture</li>
              <li>Smart contract development</li>
              <li>Cryptocurrency integration</li>
              <li>NFT marketplace solutions</li>
              <li>DeFi protocol development</li>
              <li>Cross-chain interoperability</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Security & Compliance</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Advanced encryption protocols</li>
              <li>Multi-signature wallets</li>
              <li>Audit trail implementation</li>
              <li>Regulatory compliance tools</li>
              <li>Risk management systems</li>
              <li>Privacy protection mechanisms</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BuildBlockchainPageClient;
