"use client";


import React from 'react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Product',
      links: ['Overview', 'Features', 'Solutions', 'Tutorials', 'Pricing', 'Releases']
    },
    {
      title: 'Company',
      links: ['About us', 'Careers', 'Press', 'News', 'Media kit', 'Contact']
    },
    {
      title: 'Resources',
      links: ['Blog', 'Newsletter', 'Events', 'Help centre', 'Tutorials', 'Support']
    },
    {
      title: 'Use cases',
      links: ['Startups', 'Enterprise', 'Government', 'SaaS centre', 'Marketplaces', 'Ecommerce']
    },
    {
      title: 'Social',
      links: ['Twitter', 'LinkedIn', 'Facebook', 'GitHub', 'AngelList', 'Dribbble']
    },
    {
      title: 'Legal',
      links: ['Terms', 'Privacy', 'Cookies', 'Licenses', 'Settings', 'Contact']
    }
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-slate-900 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-slate-900 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
          {/* Logo */}
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <img src="/images/logo.png" alt="Logo Novagates" width={32} height={32} />
            <span className="text-slate-900 font-semibold text-lg">NOVAGATES</span>
          </div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © 2077 Novagates. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
