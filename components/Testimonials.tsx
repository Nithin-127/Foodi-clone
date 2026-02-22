import React from 'react';
import Image from 'next/image';

export default function Testimonials() {
    return (
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24 mt-10 md:mt-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">

                {/* Left Section - Image Area */}
                <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
                    {/* Green Background Shape */}
                    <div className="relative w-[300px] h-[360px] sm:w-[380px] sm:h-[460px] md:w-[480px] md:h-[580px] flex items-end justify-center">
                        <div className="absolute inset-x-0 bottom-0 top-[15%] w-full z-0 pointer-events-none">
                            <Image
                                src="/assets/images/chef-bg.png"
                                alt="Green Background Shape"
                                fill
                                className="object-contain object-bottom"
                                priority
                            />
                        </div>

                        {/* Main Chef Image */}
                        <div className="absolute inset-x-0 bottom-0 top-[-60px] md:top-[-80px] flex flex-col items-center justify-end z-10 pointer-events-none">
                            <Image
                                src="/assets/images/chef.png"
                                alt="Chef"
                                width={500}
                                height={660}
                                className="object-contain w-[100%] h-auto max-h-[140%] drop-shadow-xl"
                                priority
                            />
                        </div>

                        {/* Emojis & Assorted Decorations */}
                        <div className="absolute top-[50%] left-0 md:left-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                            <span className="text-4xl md:text-5xl drop-shadow-md">😋</span>
                        </div>

                        <div className="absolute top-[60%] -right-4 md:-right-6 z-20 hover:scale-110 transition-transform cursor-pointer">
                            <span className="text-4xl md:text-5xl drop-shadow-md">🍕</span>
                        </div>

                        {/* Floating Speech Bubble */}
                        <div className="absolute -bottom-6 md:-bottom-8 right-0 md:-right-10 z-20 bg-white px-6 md:px-8 py-4 sm:py-5 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center gap-3 hover:-translate-y-1 transition-transform cursor-default">
                            {/* Speech Bubble Tail */}
                            <div className="absolute -left-2 bottom-[30%] w-6 h-6 bg-white rotate-45 rounded-sm -z-10"></div>

                            <span className="font-semibold text-text-dark text-sm sm:text-base whitespace-nowrap">Our Best Chef</span>
                            <span className="text-xl sm:text-2xl">😁</span>
                        </div>
                    </div>
                </div>

                {/* Right Section - Content Area */}
                <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-10 items-start">
                    <div className="flex flex-col gap-4">
                        <span className="text-red-500 font-bold tracking-[0.2em] text-sm md:text-base uppercase">
                            Testimonials
                        </span>
                        <h2 className="text-[36px] sm:text-[44px] md:text-[50px] font-bold text-text-dark leading-[1.2] max-w-[500px]">
                            What Our Customers Say About Us
                        </h2>
                    </div>

                    <p className="text-[18px] md:text-[22px] text-text-secondary leading-[1.8] max-w-[550px]">
                        “I had the pleasure of dining at Foodi last night, and I'm still raving about the experience! The attention to detail in presentation and service was impeccable”
                    </p>

                    <div className="flex items-center gap-6 mt-2">
                        {/* Customer Avatars Stack */}
                        <div className="flex -space-x-5">
                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden relative z-30 shadow-[0_10px_20px_rgba(0,0,0,0.1)] bg-[#FFDF8C]">
                                <Image src="/assets/images/review-1.png" alt="Customer 1" fill className="object-cover" />
                            </div>
                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden relative z-20 shadow-[0_10px_20px_rgba(0,0,0,0.1)] bg-[#FFC2BD]">
                                <Image src="/assets/images/review-2.png" alt="Customer 2" fill className="object-cover" />
                            </div>
                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden relative z-10 shadow-[0_10px_20px_rgba(0,0,0,0.1)] bg-[#5FD9D9]">
                                <Image src="/assets/images/review-3.png" alt="Customer 3" fill className="object-cover" />
                            </div>
                        </div>

                        {/* Feedback Info Details */}
                        <div className="flex flex-col gap-1">
                            <span className="font-bold text-text-dark text-[18px]">Customer Feedback</span>
                            <div className="flex items-center gap-2">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                                <span className="font-bold text-text-dark text-[18px]">4.9</span>
                                <span className="text-text-secondary font-medium ml-1 text-[16px]">(18.6k Reviews)</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
