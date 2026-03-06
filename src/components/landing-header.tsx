"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "AR Tools", hasDropdown: true },
    { name: "AI Tools", hasDropdown: true },
    { name: "Solutions", hasDropdown: true },
    { name: "Technologies", hasDropdown: true },
    { name: "Developers", hasDropdown: true },
    { name: "Packages", hasDropdown: false },
    { name: "Services", hasDropdown: false },
  ];

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 lg:bg-transparent + ${
        isMenuOpen ? "bg-red-950" : "bg-transparent"
      }
      `}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/images/logo.png"
              alt="Logo Novagates"
              width={32}
              height={32}
            />
            <span className="text-white font-semibold text-lg">
              NOVAGATES
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div key={item.name} className="relative group">
                <button className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                  <span>{item.name}</span>
                  {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/documentation" className="text-gray-300 hover:text-white transition-colors">
              Documentation
            </Link>
            <Link href={"/auth"} className="text-gray-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Button className="bg-slate-600 hover:bg-slate-700 text-white px-6">
              Demo Store
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  className="text-start text-gray-300 hover:text-white transition-colors"
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
                <Link href="/documentation" className="text-start text-gray-300 hover:text-white transition-colors">
                  Documentation
                </Link>
                <button className="text-start text-gray-300 hover:text-white transition-colors">
                  Sign In
                </button>
                <Button className="bg-red-600 hover:bg-red-700 text-white w-fit">
                  Demo Store
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
