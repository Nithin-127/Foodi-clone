import React from 'react';
import Image from 'next/image';

const services = [
    {
        id: 1,
        title: 'CATERING',
        description: 'Delight your guests with our flavors and presentation',
        icon: (
            <div
                className="w-[60px] h-[60px] bg-[#5FE26C]"
                style={{
                    maskImage: 'url(/assets/images/catering-icon.png)',
                    WebkitMaskImage: 'url(/assets/images/catering-icon.png)',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center'
                }}
            />
        )
    },
    {
        id: 2,
        title: 'FAST DELIVERY',
        description: 'We deliver your order promptly to your door',
        icon: (
            <div
                className="w-[60px] h-[60px] bg-[#5FE26C]"
                style={{
                    maskImage: 'url(/assets/images/time-fast-icon.png)',
                    WebkitMaskImage: 'url(/assets/images/time-fast-icon.png)',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center'
                }}
            />
        )
    },
    {
        id: 3,
        title: 'ONLINE ORDERING',
        description: 'Explore menu & order with ease using our Online Ordering',
        icon: (
            <div
                className="w-[60px] h-[60px] bg-[#5FE26C]"
                style={{
                    maskImage: 'url(/assets/images/online-ordering-icon.png)',
                    WebkitMaskImage: 'url(/assets/images/online-ordering-icon.png)',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center'
                }}
            />
        )
    },
    {
        id: 4,
        title: 'GIFT CARDS',
        description: 'Give the gift of exceptional dining with Foodi Gift Cards',
        icon: (
            <div
                className="w-[60px] h-[60px] bg-[#5FE26C]"
                style={{
                    maskImage: 'url(/assets/images/gift-cards-icon.png)',
                    WebkitMaskImage: 'url(/assets/images/gift-cards-icon.png)',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center'
                }}
            />
        )
    }
];

export default function Services() {
    return (
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">

                {/* Left Section - Content Area */}
                <div className="w-full lg:w-1/2 flex flex-col items-start gap-8 lg:pr-10">
                    <div className="flex flex-col gap-4">
                        <span className="text-red-500 font-bold tracking-[0.2em] text-sm md:text-base uppercase">
                            Our Story & Services
                        </span>
                        <h2 className="text-[36px] sm:text-[44px] md:text-[50px] font-bold text-text-dark leading-[1.2] max-w-[600px] whitespace-nowrap lg:whitespace-normal">
                            Our Culinary Journey <br />
                            And Services
                        </h2>
                    </div>

                    <p className="text-[18px] md:text-[20px] text-text-secondary leading-[1.8] max-w-[500px]">
                        Rooted in passion, we curate unforgettable dining <br className="hidden md:block" />
                        experiences and offer exceptional services, <br className="hidden md:block" />
                        blending culinary artistry with warm hospitality.
                    </p>

                    <button className="bg-primary text-white font-bold py-4 px-10 rounded-full shadow-[0_15px_30px_rgba(57,219,74,0.3)] hover:scale-105 active:scale-95 transition-transform text-lg mt-2">
                        Explore
                    </button>
                </div>

                {/* Right Section - Cards Grid */}
                <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-[700px]">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="bg-white rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-8 md:p-10 flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform duration-300 w-full sm:w-[280px] h-[300px] justify-center"
                            >
                                <div className="text-primary mb-2 flex items-center justify-center">
                                    {service.icon}
                                </div>
                                <h3 className="text-[#5FE26C] font-bold text-[18px] md:text-[20px] uppercase tracking-wide">
                                    {service.title}
                                </h3>
                                <p className="text-[#90BD95] font-medium text-[14px] md:text-[15px] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
