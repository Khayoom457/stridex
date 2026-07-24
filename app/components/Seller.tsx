"use client";

import { useState } from "react";
import { Star, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function Seller() {
    const [likedItems, setLikedItems] = useState<string[]>([]);

    const toggleLike = (id: string) => {
        setLikedItems((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const addToCart = (product: any) => {
        const existingCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        const updatedCart = [...existingCart, product];

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

        toast.success(`${product.name} added to cart!`);
    };

    const sellers = [
        {
            id: "01",
            name: "Aero Runner X",
            price: "$149.99",
            rating: 4.8,
            image: "/images/seller1.jpg",
        },
        {
            id: "02",
            name: "Peak Surge",
            price: "$139.99",
            rating: 4.5,
            image: "/images/seller2.jpg",
        },
        {
            id: "03",
            name: "Urban Flex",
            price: "$109.99",
            rating: 4.5,
            image: "/images/seller3.jpg",
        },
        {
            id: "04",
            name: "Stride Elite",
            price: "$149.99",
            rating: 4.9,
            image: "/images/seller4.jpg",
        },
    ];


    return (
        <section className="px-5 md:px-12 py-20">
            <div className="flex flex-row gap-8 items-end justify-between mb-10">
                <h1 className="text-2xl md:text-[32px] font-bold text-white">
                    BEST <br />
                    <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700 bg-clip-text text-transparent">
                        SELLERS
                    </span>
                </h1>

                <Link href="/newarrivals"
                    className="px-6 py-3 border border-gray-700 rounded-lg text-white hover:bg-white/5 transition flex items-center gap-2">
                    Shop New Arrivals
                    <ArrowRight size={21} />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {sellers.map((item) => (
                    <div
                        key={item.id}
                        className="bg-[#111111] border border-gray-700 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="relative overflow-hidden rounded-2xl group">
                            {/* Rating Badge */}
                            <div className="absolute top-4 left-4 z-10 flex items-center px-2 py-1 rounded-sm bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700">
                                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-white text-sm font-semibold ml-1">
                                    RATED
                                </span>
                            </div>

                            {/* Product Image */}
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-70 object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                            />
                        </div>

                        <div className="p-5">
                            <h3 className="text-lg font-semibold mb-2">
                                {item.name}
                            </h3>

                            <p className="text-gray-400 mb-2">{item.price}</p>

                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, index) => (
                                    <Star
                                        key={index}
                                        size={18}
                                        className={
                                            index < Math.floor(item.rating)
                                                ? "text-yellow-400 fill-yellow-400"
                                                : "text-gray-600"
                                        }
                                    />
                                ))}

                                <span className="text-gray-400 ml-2">
                                    ({item.rating})
                                </span>
                            </div>

                            <div className="flex justify-between items-center mt-4 gap-6">
                                <button
                                    onClick={() => addToCart(item)}
                                    className="px-4 py-3 w-full bg-gradient-to-r
                                    from-orange-600 via-pink-500 to-purple-700
                                    text-[12px] text-white font-normal rounded-lg
                                    shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                                >
                                    ADD TO CART
                                </button>

                                <div
                                    onClick={() => toggleLike(item.id)}
                                    className="border border-gray-500 p-2 rounded-lg cursor-pointer w-fit hover:border-red-500 transition-all duration-300"
                                >
                                    <Heart
                                        size={24}
                                        className={`transition-all duration-300 ${likedItems.includes(item.id)
                                            ? "text-red-500 fill-red-500"
                                            : "text-gray-300"
                                            }`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}