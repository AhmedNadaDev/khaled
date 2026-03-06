'use client';

interface Feature {
  title: string;
  description: string;
}

interface TechFeaturesSectionProps {
  dict: any;
  locale: string;
  leftFeatures?: Feature[];
  rightFeatures?: Feature[];
}

export default function TechFeaturesSection({
  dict,
  locale,
  leftFeatures,
  rightFeatures,
}: TechFeaturesSectionProps) {
  const left = leftFeatures || dict?.techFeatures?.defaultLeftFeatures || [];
  const right = rightFeatures || dict?.techFeatures?.defaultRightFeatures || [];

  // Interleave features: L1, R1, L2, R2...
  const features: Feature[] = [];
  const maxLength = Math.max(left.length, right.length);

  for (let i = 0; i < maxLength; i++) {
    if (left[i]) features.push(left[i]);
   
  }

  return (
    <section className="bg-nova-dark px-4 py-16 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-oxanium mb-12 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {dict?.techFeatures?.title || "Features"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col gap-2">
              <h3 className="font-oxanium text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-nova-gray-light font-montserrat text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}