"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";

interface BuildMultimediaPageClientProps {
  dict: any;
  locale: string;
}

const BuildMultimediaPageClient = ({ dict, locale }: BuildMultimediaPageClientProps) => {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <NovaGatesNavbar dict={dict} locale={locale} />
      
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Build Multimedia</h1>
          <p className="text-xl text-gray-300">Create engaging multimedia experiences for your brand</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Interactive video experiences</li>
              <li>360° content creation</li>
              <li>AR/VR multimedia integration</li>
              <li>Real-time content streaming</li>
              <li>Cross-platform compatibility</li>
              <li>Advanced media analytics</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Capabilities</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Video production and editing</li>
              <li>Audio processing and enhancement</li>
              <li>Image optimization and manipulation</li>
              <li>Interactive content development</li>
              <li>Streaming infrastructure</li>
              <li>Content delivery optimization</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BuildMultimediaPageClient;
