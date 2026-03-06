"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Mail, MapPin, Phone } from "lucide-react";
import React, { useState } from "react";
import { defaultTechLaunchDict } from "@/utils/default-dict";

const ContactPage = () => {
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    inquiry: "",
    companyName: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
        <div className="min-h-screen bg-nova-dark relative overflow-hidden">
      {/* Background gradient blur effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1064px] h-[405px] blur-3xl">
        <svg width="1264" height="505" viewBox="0 0 1264 505" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-10">
          <g filter="url(#filter0_f_bg)">
            <path d="M366.125 0L918.385 0L1164 405H100L366.125 0Z" fill="#0074FF" fillOpacity="0.1" />
          </g>
          <defs>
            <filter id="filter0_f_bg" x="0" y="-100" width="1264" height="605" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur" />
            </filter>
          </defs>
        </svg>
      </div>

      <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />

      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] p-6">
        {/* Background "CONTACT" text */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <h1 className="font-oxanium text-[220px] font-bold bg-gradient-to-r from-gray-800/40 via-blue-900/40 to-gray-800/40 bg-clip-text text-transparent leading-none -z-10">
            CONTACT
          </h1>
        </div>
        {/* Main Contact Container */}
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Section - Get In Touch */}
            <div className="space-y-8">
              {/* Header Section - Center on mobile */}
              <div className={`space-y-8 ${isMobile ? 'text-center' : ''}`}>
                {/* Contact US Tag */}
                <div className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 ${isMobile ? 'inline-block mx-auto' : 'inline-block'}`}>
                  <span className="text-white/90 text-sm font-medium">
                    Contact <span className="bg-gradient-to-r from-cyan-400 via-green-400 via-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">US</span>
                  </span>
                </div>

                {/* Main Title */}
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                    Get In Touch
                  </h1>
                  <p className="text-white/80 text-lg">
                    Enter the universe of innovation through
                  </p>
                </div>
              </div>

              {/* Contact Information Boxes - No center */}
              <div className="space-y-6">
                {/* Email Us */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 rounded-full p-3">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-1">Email Us</h3>
                      <p className="text-white/80">example@novagates.com</p>
                    </div>
                  </div>
                </div>

                {/* Call Us */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 rounded-full p-3">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-1">Call Us</h3>
                      <p className="text-white/80">+20 115 012 4215</p>
                    </div>
                  </div>
                </div>

                {/* Visit Us */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 rounded-full p-3">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-1">Visit Us</h3>
                      <p className="text-white/80">Al-Mutairi Trading Co, Al-Tijaria Tower, Sharq, Kuwait City</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Contact Form */}
            <div className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl ${isMobile ? 'p-4' : 'p-8'} overflow-hidden`}>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@novagates.com"
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Phone Number Field */}
                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Phone number
                  </label>
                  <div className="flex space-x-3">
                    <select
                      name="countryCode"
                      className="w-24 px-3 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                    >
                      <option value="+20">+20</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+81">+81</option>
                      <option value="+86">+86</option>
                    </select>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="--- ----"
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Inquiry Field */}
                <div>
                  <label htmlFor="inquiry" className="block text-white font-medium mb-2">
                    Inquiry
                  </label>
                  <select
                    id="inquiry"
                    name="inquiry"
                    value={formData.inquiry}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                    required
                  >
                    <option value="">Select an option</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="sales">Sales Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Company Name Field */}
                <div>
                  <label htmlFor="companyName" className="block text-white font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Novagates"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                    required
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter a description..."
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all resize-none"
                    required
                  />
                </div>

                {/* Send Button */}
                <div className={`flex ${isMobile ? 'justify-center' : 'justify-end'}`}>
                  <button
                    type="submit"
                    className={`relative overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-teal-400 cursor-pointer ${isMobile ? 'w-full' : 'inline-flex'}`}
                  >
                    <div className={`relative overflow-hidden p-[2px] rounded-full bg-gradient-to-b from-nova-dark from-55% to-transparent cursor-pointer ${isMobile ? 'w-full' : 'inline-flex'}`}>
                      <button className={`bg-black/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-montserrat font-bold text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer ${isMobile ? 'w-full' : ''}`}>
                        Send
                        <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                      </button>
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;