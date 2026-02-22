import React from 'react';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
            <div className="flex flex-col gap-16 md:gap-24">

                {/* Top Section - Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-6 lg:gap-8 max-w-[300px] items-center sm:items-start text-center sm:text-left mx-auto sm:mx-0">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="bg-primary text-white w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xl">
                                F
                            </div>
                            <span className="font-extrabold text-[#272727] text-2xl tracking-wide">OODI</span>
                        </div>
                        <p className="text-text-secondary text-[18px] leading-[1.8] font-medium">
                            Savor the artistry where every dish is a culinary masterpiece
                        </p>
                    </div>

                    {/* Useful links Column */}
                    <div className="flex flex-col gap-6 items-center sm:items-start text-center sm:text-left">
                        <h4 className="font-bold text-text-dark text-[20px] mb-2">Useful links</h4>
                        <ul className="flex flex-col gap-4">
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">About us</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Events</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Blogs</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">FAQ</a></li>
                        </ul>
                    </div>

                    {/* Main Menu Column */}
                    <div className="flex flex-col gap-6 items-center sm:items-start text-center sm:text-left">
                        <h4 className="font-bold text-text-dark text-[20px] mb-2">Main Menu</h4>
                        <ul className="flex flex-col gap-4">
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Home</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Offers</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Menus</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Reservation</a></li>
                        </ul>
                    </div>

                    {/* Contact Us Column */}
                    <div className="flex flex-col gap-6 items-center sm:items-start text-center sm:text-left">
                        <h4 className="font-bold text-text-dark text-[20px] mb-2">Contact Us</h4>
                        <ul className="flex flex-col gap-4">
                            <li><a href="mailto:example@email.com" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">example@email.com</a></li>
                            <li><a href="tel:+64958248966" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">+64 958 248 966</a></li>
                            <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-[16px] xl:text-[18px] font-medium">Social media</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section - Socials & Copyright */}
                <div className="flex flex-col md:flex-row items-center relative w-full mt-4 md:mt-8 gap-8 md:gap-0">

                    {/* Social Icons (Occupying exactly column width visually if using grid, but flex makes it easy) */}
                    <div className="flex items-center gap-4 w-full justify-center lg:justify-start md:w-auto z-10">
                        {/* Facebook - Green active state */}
                        <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:-translate-y-1 transition-transform shadow-lg">
                            <Image
                                src="/assets/images/facebook-icon.png"
                                alt="Facebook Icon"
                                width={18}
                                height={18}
                                className="object-contain"
                            />
                        </a>

                        {/* Instagram */}
                        <a href="#" className="w-10 h-10 rounded-full bg-[#EDFFEF] flex items-center justify-center text-text-dark hover:-translate-y-1 hover:bg-primary hover:text-white transition-all shadow-sm">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>

                        {/* Twitter */}
                        <a href="#" className="w-10 h-10 rounded-full bg-[#EDFFEF] flex items-center justify-center text-text-dark hover:-translate-y-1 hover:bg-primary hover:text-white transition-all shadow-sm">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                            </svg>
                        </a>

                        {/* YouTube */}
                        <a href="#" className="w-10 h-10 rounded-full bg-[#EDFFEF] flex items-center justify-center text-text-dark hover:-translate-y-1 hover:bg-primary hover:text-white transition-all shadow-sm">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                            </svg>
                        </a>
                    </div>

                    {/* Copyright Text */}
                    <div className="w-full md:absolute md:inset-0 flex items-center justify-center z-0 pointer-events-none">
                        <p className="text-text-secondary text-[16px] xl:text-[18px] font-medium tracking-wide pointer-events-auto text-center">
                            Copyright © 2023 Dscode | All rights reserved
                        </p>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
