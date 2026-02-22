import React from 'react';
import Image from 'next/image';

const dishes = [
    {
        id: 1,
        name: 'Fattoush salad',
        description: 'Description of the item',
        price: '24.00',
        rating: 4.9,
        image: '/assets/images/fattoush-salad.png',
    },
    {
        id: 2,
        name: 'Vegetable salad',
        description: 'Description of the item',
        price: '26.00',
        rating: 4.6,
        image: '/assets/images/vegetable-salad.png',
    },
    {
        id: 3,
        name: 'Egg vegi salad',
        description: 'Description of the item',
        price: '23.00',
        rating: 4.5,
        image: '/assets/images/egg-salad.png',
    },
];

export default function SpecialDishes() {
    return (
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                <div>
                    <span className="text-red-500 font-semibold tracking-[0.2em] text-sm uppercase mb-4 block">
                        Special Dishes
                    </span>
                    <h2 className="text-[36px] sm:text-[44px] md:text-[50px] font-bold text-text-dark leading-[1.2] max-w-[450px]">
                        Standout Dishes From Our Menu
                    </h2>
                </div>

                {/* Carousel Navigation */}
                <div className="flex items-center gap-4">
                    <button className="w-14 h-14 rounded-full bg-[#EFEFEF] flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                    <button className="w-14 h-14 rounded-full bg-[#39DB4A] flex items-center justify-center hover:opacity-90 transition-colors text-white shadow-[0_10px_20px_rgba(57,219,74,0.3)]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dishes.map((dish) => (
                    <div key={dish.id} className="bg-white rounded-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-6 relative hover:-translate-y-2 transition-transform duration-300 w-full max-w-[360px] h-[420px] mx-auto flex flex-col justify-between">
                        {/* Favorite Icon */}
                        <button className="absolute top-0 right-0 bg-[#39DB4A] w-16 h-16 rounded-bl-[40px] rounded-tr-[40px] flex items-center justify-center text-white hover:opacity-90 z-10 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                        </button>

                        {/* Dish Image */}
                        <div className="w-full h-[220px] relative mb-6 flex items-center justify-center">
                            <Image
                                src={dish.image}
                                alt={dish.name}
                                fill
                                className="object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-300"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </div>

                        {/* Card Content */}
                        <div className="flex flex-col">
                            <h3 className="text-[22px] font-bold text-text-dark mb-2">{dish.name}</h3>
                            <p className="text-text-secondary text-sm mb-6">{dish.description}</p>

                            <div className="flex items-center justify-between">
                                <span className="text-[20px] font-bold text-text-dark">
                                    <span className="text-red-500 text-sm">$</span>{dish.price}
                                </span>

                                <div className="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                    <span className="font-semibold text-text-secondary">{dish.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
