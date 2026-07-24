"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Aero Runner X",
        price: "$129.99",
        image: "/images/arrival1.jpg",
    },
    {
        id: 2,
        name: "Velocity Pro",
        price: "$139.99",
        image: "/images/arrival2.jpg",
    },
    {
        id: 3,
        name: "Urban Flex",
        price: "$109.99",
        image: "/images/arrival3.jpg",
    },
    {
        id: 4,
        name: "Stride Elite",
        price: "$149.99",
        image: "/images/arrival4.jpg",
    },
    {
        id: 5,
        name: "Bolt Runner",
        price: "$119.99",
        image: "/images/arrival1.jpg",
    },
    {
        id: 6,
        name: "Cloud Stride",
        price: "$129.99",
        image: "/images/arrival2.jpg",
    },
];

export default function SearchPage() {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <main className="px-5 md:px-12 py-16 text-white">

            <h1 className="text-4xl font-bold mb-8">
                Search Products
            </h1>

            {/* Search Box */}
            <div className="relative mb-10">

                <Search
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                    type="text"
                    placeholder="Search shoes..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="w-full h-14 pl-12 pr-4 rounded-xl bg-[#111111] border border-gray-700 focus:outline-none focus:border-orange-500"
                />

            </div>

            {/* Results */}
            <p className="text-gray-400 mb-6">
                Found {filteredProducts.length} products
            </p>

            {filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                    <h2 className="text-2xl font-semibold">
                        No Products Found
                    </h2>
                    <p className="text-gray-400 mt-2">
                        Try another keyword.
                    </p>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden group hover:border-orange-500 transition"
                        >

                            <Image
                                src={product.image}
                                alt={product.name}
                                width={500}
                                height={400}
                                className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                            />

                            <div className="p-5">

                                <h3 className="font-semibold text-lg">
                                    {product.name}
                                </h3>

                                <p className="text-orange-500 font-bold mt-2">
                                    {product.price}
                                </p>

                                <Link
                                    href={`/product/${product.id}`}
                                    className="block text-center mt-5 py-2 rounded-lg bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
                                >
                                    View Product
                                </Link>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </main>
    );
}