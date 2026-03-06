import { useState } from "react";

const steps = [
  {
    title: "Welcome to the Business Dashboard!",
    content: (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Welcome to the SaaS AI Platform</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Start your business journey with advanced AI features ready to integrate into your product.
        </p>
      </div>
    ),
  },
  {
    title: "Quick Tutorial",
    content: (
      <div className="flex flex-col items-center">
        <div className="w-full aspect-video max-w-lg mb-4 rounded-lg overflow-hidden shadow">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Quick Start Tutorial"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-center">
          Watch this video to understand how to use the dashboard and our main features.
        </p>
      </div>
    ),
  },
  {
    title: "Let's Get Started!",
    content: ({ onBrowse }: { onBrowse: () => void }) => (
      <div className="flex flex-col items-center">
        <p className="mb-4 text-center text-gray-700 dark:text-gray-200">
          Ready to choose a package or build your own AI solution?
        </p>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow mb-2"
          onClick={onBrowse}
        >
          Browse Packages
        </button>
        <span className="text-xs text-gray-400">or continue to dashboard</span>
      </div>
    ),
  },
];

export default function OnboardingWizard({ onFinish, onBrowsePackages, initialStep = 0 }: { onFinish: () => void; onBrowsePackages: () => void; initialStep?: number }) {
  const [step, setStep] = useState(initialStep);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const handleNext = () => {
    if (step < steps.length - 1) {
      setDirection('next');
      setAnimating(true);
      setTimeout(() => {
        setStep((s) => s + 1);
        setAnimating(false);
      }, 300);
    } else onFinish();
  };
  const handlePrev = () => {
    if (step > 0) {
      setDirection('prev');
      setAnimating(true);
      setTimeout(() => {
        setStep((s) => s - 1);
        setAnimating(false);
      }, 300);
    }
  };
  const handleSkip = () => onFinish();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8 w-full max-w-2xl mx-auto animate-fade-in min-h-[400px] flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <span
                key={i}
                className={`w-3 h-3 rounded-full ${i === step ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-700"}`}
              ></span>
            ))}
          </div>
          <button className="text-xs text-gray-400 hover:underline" onClick={handleSkip}>
            Skip
          </button>
        </div>
        <h3 className="text-xl font-semibold mb-2 text-center">{steps[step].title}</h3>
        <div className="mb-6 flex-1 flex items-center justify-center relative overflow-hidden min-h-[120px]">
          <div
            key={step}
            className={`absolute w-full transition-all duration-300
              ${animating
                ? direction === 'next'
                  ? 'opacity-0 translate-x-16'
                  : 'opacity-0 -translate-x-16'
                : 'opacity-100 translate-x-0'}
            `}
          >
            {step === 2
              ? steps[2].content({ onBrowse: onBrowsePackages })
              : steps[step].content}
          </div>
        </div>
        <div className="flex justify-between mt-4">
          {step > 0 ? (
            <button
              className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium disabled:opacity-50"
              onClick={handlePrev}
              disabled={animating}
            >
              Previous
            </button>
          ) : <div />}
          {/* Hide Next button on last step */}
          {step < steps.length - 1 && (
            <button
              className="px-4 py-2 rounded bg-blue-600 text-white font-semibold disabled:opacity-50"
              onClick={handleNext}
              disabled={animating}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
} 