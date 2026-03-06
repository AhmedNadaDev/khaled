import { Lock } from "lucide-react";

export default function SDKSection() {
  const platforms = [
    { name: "OpenCart", logo: "https://api.builder.io/api/v1/image/assets/TEMP/fa46a05613955e9506e96ba086b0b64420509dd1?width=600" },
    { name: "Magento", logo: "https://api.builder.io/api/v1/image/assets/TEMP/c9178345148fdb7964e0e210efa58b06bbb87c71?width=600" },
    { name: "Shopify", logo: "https://api.builder.io/api/v1/image/assets/TEMP/530d6d839a6bcd646da7046d1beb90fa8b96bdd7?width=600" },
    { name: "WooCommerce", logo: "https://api.builder.io/api/v1/image/assets/TEMP/5d8cb8f25bcd43b1c716961c2e6919e0a6685db1?width=600" }
  ];

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-vto-dark via-vto-dark/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-vto-dark via-vto-dark/50 to-transparent"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-oxanium font-bold text-4xl text-vto-text-light mb-6 tracking-tight">
            Are You Ready To Launch?
          </h2>
          <h3 className="font-oxanium font-bold text-2xl text-white mb-6">
            Smooth Integrations with Leading Platforms
          </h3>
          <p className="font-montserrat text-lg text-white max-w-3xl mx-auto">
            Our SDKs and plugins for Websites & Mobile Applications are designed to connect effortlessly with the world's most trusted platforms allowing easy integration into your brand sites. Whether you're running an online store or a mobile app, we've got you covered.
          </p>
        </div>

        {/* SDK Options */}
        <div className="flex flex-col sm:flex-row gap-8 mb-16 max-w-4xl mx-auto">
          {/* Website SDKs */}
          <div className="flex-1 relative">
            <div className="border border-white/20 rounded-2xl bg-black/20 backdrop-blur-sm p-6 h-36 flex flex-col justify-between">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-xl border border-white/20 bg-black/20 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-montserrat font-bold text-xl text-white text-center">
                  SDKs & Plugins For Websites
                </h4>
              </div>
              <div className="h-3 bg-vto-gradient-start blur-xl opacity-50"></div>
            </div>
          </div>

          {/* Mobile SDKs */}
          <div className="flex-1 relative">
            <div className="border border-white/20 rounded-2xl bg-black/20 backdrop-blur-sm p-6 h-36 flex flex-col justify-between">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-xl border border-white/20 bg-black/20 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-montserrat font-bold text-xl text-white text-center">
                  Native SDKs For Mobile Apps
                </h4>
              </div>
              <div className="h-3 bg-vto-gradient-start blur-xl opacity-50"></div>
            </div>
          </div>
        </div>

        {/* Platform Logos */}
        <div className="relative">
          <div className="flex items-center justify-center gap-8 pb-6 overflow-hidden">
            <div className="flex items-center gap-20 animate-pulse">
              {platforms.map((platform, index) => (
                <div key={index} className="flex-shrink-0">
                  <img
                    src={platform.logo}
                    alt={platform.name}
                    className="h-16 lg:h-20 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
