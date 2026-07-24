"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Arrival() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "start",
    });

    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;

        setScrollSnaps(emblaApi.scrollSnapList());
        onSelect();

        emblaApi.on("select", onSelect);

        return () => {
            emblaApi.off("select", onSelect);
        };
    }, [emblaApi, onSelect]);

    const arrivals = [
        {
            id: "01",
            name: "Bolt Runner",
            price: "$119.99",
            image: "/images/arrival1.jpg",
        },
        {
            id: "02",
            name: "Peak Surge",
            price: "$129.99",
            image: "/images/arrival2.jpg",
        },
        {
            id: "03",
            name: "Neo Dash",
            price: "$259.99",
            image: "/images/arrival3.jpg",
        },
        {
            id: "04",
            name: "Flex Motion",
            price: "$108.99",
            image: "/images/arrival4.jpg",
        },
        {
            id: "05",
            name: "Bolt Runner",
            price: "$119.99",
            image: "/images/arrival1.jpg",
        },
        {
            id: "06",
            name: "Peak Surge",
            price: "$129.99",
            image: "/images/arrival2.jpg",
        },
        {
            id: "07",
            name: "Neo Dash",
            price: "$259.99",
            image: "/images/arrival3.jpg",
        },
        {
            id: "08",
            name: "Flex Motion",
            price: "$108.99",
            image: "/images/arrival4.jpg",
        },
        {
            id: "09",
            name: "Speed Elite",
            price: "$149.99",
            image: "/images/arrival1.jpg",
        },
        {
            id: "10",
            name: "Urban Sprint",
            price: "$139.99",
            image: "/images/arrival3.jpg",
        },
    ];

    return (
        <section className="px-5 md:px-12 py-20">
            {/* Header */}
            <div className="flex items-end justify-between mb-10">
                <h1 className="text-2xl md:text-[32px] font-bold text-white">
                    NEW <br />
                    <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700 bg-clip-text text-transparent">
                        ARRIVALS
                    </span>
                </h1>

                <Link href="/newarrivals"
                    className="px-6 py-3 border border-gray-700 rounded-lg text-white hover:bg-white/5 transition flex items-center gap-2">
                    Shop New Arrivals
                    <ArrowRight size={21} />
                </Link>
            </div>

            {/* Carousel */}
            <div ref={emblaRef} className="overflow-hidden">
                <div className="flex">
                    {arrivals.map((item) => (
                        <div
                            key={item.id}
                            className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_25%] px-2"
                        >
                            <div className="bg-[#111111] border border-[#232323] rounded-2xl overflow-hidden">
                                <div className="overflow-hidden rounded-2xl group">
                                    <img src={item.image} alt={item.name}
                                        className="w-full h-50 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                <div className="p-4">
                                    <h3 className="text-md font-medium text-white">
                                        {item.name}
                                    </h3>

                                    <p className="text-base font-semibold text-white mt-1">
                                        {item.price}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Dots + Navigation */}
            <div className="relative mt-9">
                {/* Dots */}
                <div className="flex justify-center items-center gap-2">
                    {scrollSnaps.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => emblaApi?.scrollTo(index)}
                            className={`rounded-full transition-all cursor-pointer ${selectedIndex === index
                                ? "bg-orange-500 h-3.5 w-3.5"
                                : "border border-gray-500 h-2 w-2"
                                }`}
                        />
                    ))}
                </div>

                {/* Arrows */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-2">
                    <button
                        onClick={() => emblaApi?.scrollPrev()}
                        className="w-8 h-8 rounded-md border border-gray-600 text-white cursor-pointer flex items-center justify-center hover:bg-purple-600/10 transition"
                    >
                        <ArrowLeft size={14} />
                    </button>

                    <button
                        onClick={() => emblaApi?.scrollNext()}
                        className="w-8 h-8 rounded-md border border-gray-600 text-white cursor-pointer flex items-center justify-center hover:bg-purple-600/10 transition"
                    >
                        <ArrowRight size={14} />
                    </button>
                </div>
            </div>
        </section>
    );
}