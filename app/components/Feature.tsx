"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { ArrowRight } from 'lucide-react';

export default function Feature() {
    const features = [
        {
            id: "01",
            icon: "/images/Run.svg",
            title: "RUNNING SHOES",
            description: "Engineered for speed and endurance",
            products: "120+ Products",
            image: "/images/Run-shoe.png",
            background: "bg-gradient-to-r from-[#FA3415] to-[#DB1C70]",
            absolute: "absolute right-0 bottom-0",
        },
        {
            id: "02",
            icon: "/images/Subtract.svg",
            title: "CASUAL SNEAKERS",
            description: "Style and comfort everyday",
            products: "150+ Products",
            image: "/images/Casual.png",
            background: "bg-gradient-to-r from-[#F54B21] to-[#FBAE07]",
            absolute: "absolute right-0 bottom-0",
        },
        {
            id: "03",
            icon: "/images/Training.svg",
            title: "TRAINING SHOES",
            description: "Power your every workout",
            products: "100+ Products",
            image: "/images/TrainingShoe.png",
            background: "bg-gradient-to-r from-[#2DD170] to-[#008D99]",
            absolute: "absolute right-0 top-0",
        },
        {
            id: "04",
            icon: "/images/Performance.svg",
            title: "PERFORMANCE SHOES",
            description: "Built for speed, agility, and peak performance",
            products: "90+ Products",
            image: "/images/PerformanceShoe.png",
            background: "bg-gradient-to-r from-[#8814A9] to-[#2A15BA]",
            absolute: "absolute right-0 bottom-0",
        },
    ];

    return (
        <section className="px-6 md:px-12 py-20">
            <h1 className="text-2xl md:text-[32px] font-bold text-white mb-10">
                FEATURED <br />
                <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700 bg-clip-text text-transparent">
                    CATEGORIES
                </span>
            </h1>

            <Swiper
                spaceBetween={24}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                }}
            >
                {features.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div
                            className={`relative h-[415px] rounded-[32px] p-6 overflow-hidden text-white ${item.background}`}
                        >
                            {/* Icon */}
                            <img
                                src={item.icon}
                                alt={item.title}
                                className="w-16 h-16 mb-6"
                            />

                            {/* Content */}
                            <div className="max-w-[190px] relative z-10">
                                <h2 className="text-[24px] font-bold leading-tight">
                                    {item.title}
                                </h2>

                                <div className="w-12 h-[2px] bg-white/50 my-4"></div>

                                <p className="text-base text-white/90 mb-5">
                                    {item.description}
                                </p>

                                <p className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-sm">
                                    {item.products}
                                </p>
                            </div>

                            {/* Shoe Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className={`w-[250px] object-cover ${item.absolute}`}
                            />

                            {/* Arrow Button */}
                            <button className="absolute bottom-6 left-6 w-10 h-10 rounded-full bg-black flex items-center justify-center text-white text-xl">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}