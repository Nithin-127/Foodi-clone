'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative bg-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 md:px-20 max-w-[1440px] mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <span className="text-white font-black text-xl">F</span>
          </div>
          <Image src="/assets/images/logo-text.png" alt="OODI" width={70} height={24} className="object-contain" />
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8 text-lg font-medium">
          <a href="#" className="text-primary hover:opacity-80 transition-opacity">Home</a>
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
            <span>Menu</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m6 9 6 6 6-6" /></svg>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
            <span>Services</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m6 9 6 6 6-6" /></svg>
          </div>
          <a href="#" className="text-text-dark hover:text-primary transition-colors">Offers</a>
        </div>

        {/* Icons & Contact */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="p-2 cursor-pointer hover:text-primary transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          </button>
          <button className="relative p-2 cursor-pointer hover:text-primary transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">8</span>
          </button>
          <button className="hidden lg:flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-all cursor-pointer shadow-[0_8px_30px_rgb(57,219,74,0.3)]">
            <Image
              src="/assets/images/phone-call-icon.png"
              alt="Phone Call"
              width={18}
              height={18}
              className="object-contain brightness-0 invert"
            />
            Contact
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-text-dark hover:text-primary transition-colors cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M4 6h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-6 text-lg font-medium border-t border-zinc-100 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#" className="text-primary" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#" className="text-text-dark hover:text-primary" onClick={() => setIsMenuOpen(false)}>Menu</a>
          <a href="#" className="text-text-dark hover:text-primary" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#" className="text-text-dark hover:text-primary" onClick={() => setIsMenuOpen(false)}>Offers</a>
          <button className="flex flex-row items-center justify-center gap-2 bg-primary text-white py-4 rounded-full font-bold shadow-lg mt-2">
            <Image
              src="/assets/images/phone-call-icon.png"
              alt="Phone Call"
              width={18}
              height={18}
              className="object-contain brightness-0 invert"
            />
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
