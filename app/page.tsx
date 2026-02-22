import React from 'react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import PopularCategories from '@/components/PopularCategories';
import SpecialDishes from '@/components/SpecialDishes';
import Testimonials from '@/components/Testimonials';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-[1440px] mx-auto overflow-hidden">
        {/* Hero Section */}
        <div className="px-6 md:px-12 lg:px-20 pt-8 pb-20 md:py-12 lg:py-16 flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-80px)]">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 md:gap-8 text-center lg:text-left items-center lg:items-start order-2 lg:order-1">
            <h1 className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[62px] font-bold leading-[1.15] text-text-dark max-w-[600px]">
              Dive into Delights <br />
              <span className="whitespace-normal lg:whitespace-nowrap">Of Delectable <span className="text-primary">Food</span></span>
            </h1>

            <p className="text-base md:text-xl text-text-secondary leading-relaxed max-w-[500px]">
              Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 md:gap-8 mt-4 w-full sm:w-auto">
              <button className="bg-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-lg shadow-[0_20px_40px_rgba(57,219,74,0.3)] hover:scale-105 active:scale-95 transition-transform cursor-pointer w-full sm:w-auto">
                Order Now
              </button>
              <div className="flex items-center gap-4 cursor-pointer group">
                <span className="text-lg font-semibold text-text-secondary">Watch Video</span>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m7 4 12 8-12 8V4z" /></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Image Area */}
          <div className="w-full lg:w-1/2 relative mt-16 md:mt-24 lg:mt-0 flex justify-center items-center order-1 lg:order-2 mb-20 lg:mb-0">
            {/* Green Circle Background */}
            <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] bg-primary rounded-full">
              {/* Main Hero Image */}
              <div className="absolute inset-x-0 bottom-0 top-[-30px] sm:top-[-40px] md:top-[-70px] lg:top-[-80px] flex items-end justify-center">
                <Image
                  src="/assets/images/hero-image.png"
                  alt="Foodi Hero"
                  width={500}
                  height={500}
                  className="object-contain w-[90%] sm:w-full"
                  priority
                />
              </div>

              {/* Floating Speech Bubble */}
              <div className="absolute top-[5%] sm:top-[15%] -left-2 sm:-left-10 md:-left-24 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center gap-2 animate-bounce z-10 scale-75 sm:scale-100">
                <span className="text-red-500 font-bold whitespace-nowrap text-xs sm:text-sm">Hot spicy Food 🌶️</span>
                <div className="absolute -bottom-2 right-4 w-3 h-3 sm:w-4 sm:h-4 bg-white rotate-45"></div>
              </div>

              {/* Bottom Cards Alignment */}
              <div className="absolute -bottom-12 sm:-bottom-12 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-4 md:gap-6 z-20 w-max max-w-[95vw] scale-90 sm:scale-100">
                {/* Card 1 - Spicy Noodles */}
                <div className="bg-white p-2 sm:p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center gap-3 sm:gap-4 w-[180px] sm:w-[240px] hover:scale-105 transition-transform">
                  <div className="w-10 h-10 sm:w-16 sm:h-16 bg-[#FFEFE0] rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <Image
                      src="/assets/images/spicy-noodles.png"
                      alt="Spicy noodles"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-text-dark text-xs sm:text-base">Spicy noodles</span>
                    <div className="flex text-[#FFC107] text-[10px] sm:text-sm">
                      <span>★</span><span>★</span><span>★</span><span className="text-zinc-200">★</span><span className="text-zinc-200">★</span>
                    </div>
                    <span className="font-bold mt-0.5 sm:mt-1 text-sm sm:text-lg text-text-dark"><span className="text-[#FF4A52] text-[10px] sm:text-sm">$</span>18.00</span>
                  </div>
                </div>

                {/* Card 2 - Vegetarian Salad */}
                <div className="bg-white p-2 sm:p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center gap-3 sm:gap-4 w-[180px] sm:w-[240px] hover:scale-105 transition-transform">
                  <div className="w-10 h-10 sm:w-16 sm:h-16 bg-[#E1FFE5] rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <Image
                      src="/assets/images/veg-salad.png"
                      alt="Vegetarian salad"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-text-dark text-xs sm:text-base">Vegetarian salad</span>
                    <div className="flex text-[#FFC107] text-[10px] sm:text-sm">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-zinc-200">★</span>
                    </div>
                    <span className="font-bold mt-0.5 sm:mt-2 text-sm sm:text-lg text-text-dark"><span className="text-[#FF4A52] text-[10px] sm:text-sm">$</span>23.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="py-12 md:py-20 bg-[#f9f9f9]/50">
          <PopularCategories />
        </div>

        {/* Special Dishes */}
        <SpecialDishes />

        {/* Testimonials */}
        <Testimonials />

        {/* Services */}
        <Services />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
