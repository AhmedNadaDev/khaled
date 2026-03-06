import type { ReactNode } from 'react';
import NovaGatesNavbar from '../nav/navbar';

interface LayoutProps {
  children: ReactNode;
  showBackgroundPattern?: boolean;
  dict: any;
  locale: string;
}

export default function BackgroundLayout({ children, showBackgroundPattern = true, dict, locale }: LayoutProps) {
  const dotPattern = {
    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)`,
    backgroundSize: '24px 24px'
  };

  return (
    <div className="min-h-screen bg-nova-dark relative overflow-hidden text-nova-text-light">
      {/* Background Pattern - Full Page Dots Grid */}
      {showBackgroundPattern && (
        <>
          {/* Full page dots pattern */}
          <div className="absolute inset-0 w-full h-full opacity-30">
            <div
              className="w-full h-full"
              style={dotPattern}
            ></div>
          </div>

          {/* Gradient Blur Effects */}
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-[1064px] h-[405px] opacity-10">
            <div className="w-full h-full bg-blue-600/20 blur-3xl"></div>
          </div>

          {/* Additional blur effects for atmosphere */}
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-green-500/20 to-blue-500/20 rounded-full blur-3xl opacity-30"></div>
        </>
      )}

      {/* Navigation */}
      <div className="relative z-40">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
}