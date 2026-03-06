"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LandingHero() {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Tree Silhouette */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero/vto-hero.png')`,
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="max-w-2xl mx-auto">
          {/* Badge */}
          <div className="mb-8">
            <span className="inline-block text-sm text-gray-300 font-semibold tracking-wider">
              VTO Tech Gate
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-semibold text-white mb-8">
            Virtual Beauty,
            <br />
            <span className="text-white">Redefined</span>          </h1>

          {/* Description */}
          <p className="text-md lg:text-lg text-gray-300 mb-12 max-w-xl leading-relaxed">
            Step into a world where elegance meets innovation. Our Virtual
            Try-On suites offer a seamless blend of realism and artistry from
            lip shades to hair dye, every detail is crafted for perfection.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 transition-all duration-300 px-8 py-4 text-lg rounded-lg"
            >
              Try Now
            </Button>
            <Button
              size="lg"
              className="bg-red-800 hover:bg-red-950 text-white px-8 py-4 text-lg transition-all duration-300 rounded-lg"
            >
              Demo
            </Button>
          </div>
        </div>

        {/* Right Side - VTO Cards */}
        <div className="hidden xl:flex justify-end items-end min-h-screen">
          <div className="flex gap-4 overflow-x-auto max-w-full p-4">
            {[...Array(20)].map((_, index) => (
              <div
                key={index}
                className="min-w-48 h-64 bg-slate-800/90 backdrop-blur-sm rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer relative"
              >
                <div
                  className="w-full h-full bg-cover bg-center grayscale"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-zinc-900/20 flex items-end p-4">
                  <div className="text-white">
                    <div className="text-base font-semibold mb-1">
                      VTO Tech Gate {index + 1}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};