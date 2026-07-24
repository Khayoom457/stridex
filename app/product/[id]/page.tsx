"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const products = [
    {
        id: "1",
        name: "Aero Runner X",
        price: "$129.99",
        image: "/images/arrival1.jpg",
        description:
            "Built for speed, comfort, and everyday performance.",
    },
    {
        id: "2",
        name: "Velocity Pro",
        price: "$139.99",
        image: "/images/arrival2.jpg",
        description:
            "Lightweight running shoe with responsive cushioning.",
    },
    {
        id: "3",
        name: "Urban Flex",
        price: "$109.99",
        image: "/images/arrival3.jpg",
        description:
            "Modern lifestyle sneaker designed for daily wear.",
    },
    {
        id: "4",
        name: "Stride Elite",
        price: "$149.99",
        image: "/images/arrival4.jpg",
        description:
            "Premium performance footwear for athletes.",
    },
];

export default function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const router = useRouter();

    const { id } = use(params);

    const product = products.find(
        (item) => item.id === id
    );

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                <h1 className="text-3xl font-bold">
                    Product Not Found
                </h1>
            </div>
        );
    }

    const addToCart = () => {
        const existingCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        const updatedCart = [...existingCart, product];

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        router.push("/cart");
    };

    return (
        <main className="px-5 md:px-12 py-16 text-white">

            <div className="grid lg:grid-cols-2 gap-12">

                {/* Product Image */}
                <div className="bg-[#111111] rounded-3xl overflow-hidden border border-gray-800">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={700}
                        height={600}
                        className="w-full h-[600px] object-cover"
                    />
                </div>

                {/* Product Info */}
                <div>

                    <p className="text-orange-500 font-semibold mb-2">
                        StrideX Collection
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        {product.name}
                    </h1>

                    <p className="text-3xl font-bold text-orange-500 mb-6">
                        {product.price}
                    </p>

                    <p className="text-gray-400 leading-relaxed mb-8">
                        {product.description}
                    </p>

                    {/* Size Selection */}
                    <div className="mb-8">
                        <h3 className="font-semibold mb-3">
                            Select Size
                        </h3>

                        <div className="flex gap-3 flex-wrap">
                            {["6", "7", "8", "9", "10", "11"].map(
                                (size) => (
                                    <button
                                        key={size}
                                        className="w-12 h-12 rounded-lg border border-gray-700 hover:border-orange-500 transition"
                                    >
                                        {size}
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                        <h3 className="font-semibold mb-3">
                            Features
                        </h3>

                        <ul className="space-y-2 text-gray-400">
                            <li>✓ Lightweight Design</li>
                            <li>✓ Breathable Mesh Upper</li>
                            <li>✓ Cushioned Sole</li>
                            <li>✓ Premium Build Quality</li>
                            <li>✓ Durable Rubber Outsole</li>
                        </ul>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">

                        <button
                            onClick={addToCart}
                            className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:opacity-90 transition"
                        >
                            Add To Cart
                        </button>

                        <Link
                            href="/shop"
                            className="flex-1 text-center py-3 rounded-xl border border-gray-700 hover:border-orange-500 transition"
                        >
                            Back To Shop
                        </Link>

                    </div>

                </div>

            </div>

        </main>
    );
}