"use client";
import { useState } from "react";

import Layout from "../components/Layout";

import Image from "next/image";
import { Filter, ArrowUpDown } from "lucide-react";
import Link from "next/link";

export default function ShopPage() {

    type Product = {
        id: string;
        name: string;
        price: string;
        image: string;
        category: string;
        gender: string;
        sizes: string[];
    };

    const products: Product[] = [
        {
            id: "1",
            name: "Aero Runner X",
            price: "$129.99",
            image: "/images/arrival1.jpg",
            category: "Running Shoes",
            gender: "Men",
            sizes: ["8", "9", "10", "11"],
        },
        {
            id: "2",
            name: "Velocity Pro",
            price: "$139.99",
            image: "/images/arrival2.jpg",
            category: "Running Shoes",
            gender: "Men",
            sizes: ["7", "8", "9", "10"],
        },
        {
            id: "3",
            name: "Urban Flex",
            price: "$109.99",
            image: "/images/arrival3.jpg",
            category: "Casual Sneakers",
            gender: "Women",
            sizes: ["6", "7", "8", "9"],
        },
        {
            id: "4",
            name: "Stride Elite",
            price: "$149.99",
            image: "/images/arrival4.jpg",
            category: "Trainers",
            gender: "Unisex",
            sizes: ["8", "9", "10", "11"],
        },
        {
            id: "5",
            name: "Bolt Runner",
            price: "$119.99",
            image: "/images/arrival1.jpg",
            category: "Running Shoes",
            gender: "Men",
            sizes: ["7", "8", "9"],
        },
        {
            id: "6",
            name: "Cloud Stride",
            price: "$129.99",
            image: "/images/arrival2.jpg",
            category: "Lifestyle",
            gender: "Unisex",
            sizes: ["8", "9", "10"],
        },
    ];

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("Featured");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedGender, setSelectedGender] = useState("");
    const [selectedSize, setSelectedSize] = useState("");

    const filteredProducts = products.filter((product) => {

        const searchMatch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const categoryMatch =
            !selectedCategory ||
            product.category === selectedCategory;

        const genderMatch =
            !selectedGender ||
            product.gender === selectedGender;

        const sizeMatch =
            !selectedSize ||
            product.sizes.includes(selectedSize);

        return (
            searchMatch &&
            categoryMatch &&
            genderMatch &&
            sizeMatch
        );

    });

    const addToCart = (product: Product) => {
        const existingCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        const cartItem = {
            ...product,
            cartId: Date.now(),
        };

        const updatedCart = [...existingCart, cartItem];

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        const priceA = parseFloat(a.price.replace("$", ""));
        const priceB = parseFloat(b.price.replace("$", ""));

        switch (sortBy) {
            case "Price Low → High":
                return priceA - priceB;

            case "Price High → Low":
                return priceB - priceA;

            default:
                return 0;
        }
    });


    return (
        <Layout>
            {/* Shop Content */}

            <main className="px-5 md:px-12 py-16 text-white">

                {/* Hero */}
                <section className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        SHOP
                    </h1>

                    <h2 className="text-xl md:text-2xl font-semibold mb-4">
                        Find Your Perfect Pair
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Explore our complete collection of premium footwear designed
                        for performance, comfort, and everyday style.
                    </p>
                </section>

                {/* Shop Layout */}
                <section className="grid lg:grid-cols-[280px_1fr] gap-8">

                    {/* Sidebar */}
                    <aside className="hidden lg:block bg-[#111111] border border-gray-800 rounded-2xl p-6 h-fit">

                        <h3 className="text-xl font-bold mb-6">
                            Filters
                        </h3>

                        <div className="space-y-8">

                            {/* Category */}
                            <div>
                                <h4 className="font-semibold mb-3">
                                    Category
                                </h4>

                                <div className="space-y-2 text-gray-400">

                                    {[
                                        "Running Shoes",
                                        "Casual Sneakers",
                                        "Trainers",
                                        "Lifestyle",
                                    ].map((category) => (
                                        <label
                                            key={category}
                                            className="block cursor-pointer"
                                        >
                                            <input
                                                type="radio"
                                                name="category"
                                                className="mr-2"
                                                onChange={() =>
                                                    setSelectedCategory(category)
                                                }
                                            />
                                            {category}
                                        </label>
                                    ))}

                                </div>
                            </div>

                            {/* Gender */}
                            <div>
                                <h4 className="font-semibold mb-3">
                                    Gender
                                </h4>

                                <div className="space-y-2 text-gray-400">

                                    {["Men", "Women", "Unisex"].map(
                                        (gender) => (
                                            <label
                                                key={gender}
                                                className="block cursor-pointer"
                                            >
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    className="mr-2"
                                                    onChange={() =>
                                                        setSelectedGender(gender)
                                                    }
                                                />
                                                {gender}
                                            </label>
                                        )
                                    )}

                                </div>
                            </div>

                            {/* Size */}
                            <div>
                                <h4 className="font-semibold mb-3">
                                    Size
                                </h4>

                                <div className="grid grid-cols-3 gap-2">

                                    {["6", "7", "8", "9", "10", "11"].map(
                                        (size) => (
                                            <button
                                                key={size}
                                                onClick={() =>
                                                    setSelectedSize(size)
                                                }
                                                className={`rounded-lg py-2 border transition ${selectedSize === size
                                                    ? "border-orange-500 bg-orange-500 text-white"
                                                    : "border-gray-700 hover:border-orange-500"
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        )
                                    )}

                                </div>
                            </div>

                            {/* Clear Filters */}
                            <button
                                onClick={() => {
                                    setSelectedCategory("");
                                    setSelectedGender("");
                                    setSelectedSize("");
                                }}
                                className="w-full py-3 rounded-xl border border-orange-500 hover:bg-orange-500 hover:text-white transition"
                            >
                                Clear Filters
                            </button>

                        </div>

                    </aside>

                    {/* Products */}
                    <div>

                        {/* Mobile Filter + Sort */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                            {/* Product Count */}
                            <div>
                                <h2 className="text-2xl font-bold">
                                    All Products
                                </h2>

                                <p className="text-gray-400">
                                    Showing {products.length} products
                                </p>
                            </div>

                            {/* Filter + Sort */}
                            <div className="flex items-center gap-3">

                                <button className="lg:hidden flex items-center gap-2 border border-gray-700 px-4 py-2 rounded-xl hover:border-orange-500 transition">
                                    <Filter size={18} />
                                    Filters
                                </button>

                                <div className="relative">
                                    <ArrowUpDown
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="bg-[#111111] border border-gray-700 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-orange-500 appearance-none"
                                    >
                                        <option>Featured</option>
                                        <option>Newest</option>
                                        <option>Price Low → High</option>
                                        <option>Price High → Low</option>
                                    </select>
                                </div>

                            </div>

                            <input
                                type="text"
                                placeholder="Search shoes..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-fit h-12 px-4 rounded-xl bg-[#111111] border border-gray-700"
                            />

                        </div>

                        {/* Product Grid */}
                        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {sortedProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden group hover:border-orange-500 transition-all duration-300"
                                >
                                    <div className="overflow-hidden">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            width={500}
                                            height={400}
                                            className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                                        />
                                    </div>

                                    <div className="p-5">
                                        <h3 className="font-semibold text-lg">
                                            {product.name}
                                        </h3>

                                        <p className="text-orange-500 font-bold mt-2">
                                            {product.price}
                                        </p>

                                        <div className="flex gap-3 mt-5">
                                            <Link
                                                href={`/product/${product.id}`}
                                                className="flex-1 border border-gray-700 rounded-lg py-2 hover:border-orange-500 text-center"
                                            >
                                                Details
                                            </Link>

                                            <Link
                                                href="/cart"
                                                onClick={() => addToCart(product)}
                                                className="flex-1 flex items-center justify-center bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 rounded-lg py-2 text-white hover:opacity-90 transition"
                                            >
                                                Add Cart
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* Why Shop With Us */}
                <section className="mt-24">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Why Shop With StrideX?
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            "Premium Quality",
                            "Fast Shipping",
                            "Easy Returns",
                            "Secure Payments",
                        ].map((item) => (
                            <div
                                key={item}
                                className="bg-[#111111] border border-gray-800 rounded-2xl p-6 text-center"
                            >
                                <h3 className="font-semibold">{item}</h3>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="mt-24">
                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-10 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Need Help Finding The Right Pair?
                        </h2>

                        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                            Can't find the right pair? Contact our support team for
                            personalized recommendations.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-block mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
                        >
                            Contact Us
                        </Link>
                    </div>
                </section>

            </main>
        </Layout>
    );
}