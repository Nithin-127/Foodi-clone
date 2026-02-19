import React from 'react';
import Image from 'next/image';

const categories = [
    {
        id: 1,
        title: 'Main Dish',
        description: '(86 dishes)',
        image: '/assets/images/category-main.png',
    },
    {
        id: 2,
        title: 'Break Fast',
        description: '(12 break fast)',
        image: '/assets/images/category-breakfast.png',
    },
    {
        id: 3,
        title: 'Dessert',
        description: '(48 dessert)',
        image: '/assets/images/category-dessert.png',
    },
    {
        id: 4,
        title: 'Browse All',
        description: '(255 Items)',
        image: '/assets/images/category-all.png',
    },
];

const PopularCategories = () => {
    return (
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16">
            <div className="text-center mb-12">
                <h5 className="text-[#FF6868] uppercase tracking-[0.2em] font-bold text-sm mb-4">
                    Customer Favorites
                </h5>
                <h2 className="text-[36px] md:text-[48px] font-bold text-[#000000]">
                    Popular Categories
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="bg-white rounded-[40px] p-6 md:p-8 flex flex-col items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:scale-105 transition-transform cursor-pointer border border-[#F5F5F5]"
                    >
                        <div className="w-28 h-28 md:w-32 md:h-32 bg-[#C1FFC9] rounded-full flex items-center justify-center mb-4 md:mb-6 overflow-hidden">
                            <Image
                                src={category.image}
                                alt={category.title}
                                width={100}
                                height={100}
                                className="object-contain"
                            />
                        </div>
                        <h3 className="text-[18px] md:text-[20px] font-bold text-[#1E1E1E] mb-1 md:mb-2 text-center">
                            {category.title}
                        </h3>
                        <p className="text-[#555555] font-medium text-sm md:text-base text-center">
                            {category.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PopularCategories;
