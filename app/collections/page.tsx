import Layout from "../components/Layout";

import Image from "next/image";
import Link from "next/link";

export default function CollectionsPage() {
    const collections = [
        {
            title: "Running Collection",
            description:
                "Built for speed, endurance, and comfort. Lightweight support, responsive cushioning, and superior breathability.",
            image: "/images/arrival1.jpg",
            products: ["Aero Runner X", "Velocity Pro", "Motion Sprint"],
            button: "Explore Running Collection",
        },
        {
            title: "Lifestyle Collection",
            description:
                "Modern sneakers for everyday wear. Perfect for work, travel, and daily adventures.",
            image: "/images/arrival2.jpg",
            products: ["Urban Flex", "Street Motion", "Cloud Walk"],
            button: "Explore Lifestyle Collection",
        },
        {
            title: "Performance Collection",
            description:
                "Engineered for athletes and active lifestyles with advanced materials and innovative technology.",
            image: "/images/arrival3.jpg",
            products: ["Stride Elite", "Velocity Edge", "Power Flex"],
            button: "Explore Performance Collection",
        },
        {
            title: "Limited Edition",
            description:
                "Exclusive designs produced in limited quantities with unique colorways and premium finishes.",
            image: "/images/arrival4.jpg",
            products: ["Midnight Shadow", "Neon Rush", "Titanium Edition"],
            button: "Shop Limited Editions",
        },
    ];

    const features = [
        {
            title: "Premium Craftsmanship",
            desc: "Built using high-quality materials and attention to detail.",
        },
        {
            title: "Innovative Technology",
            desc: "Advanced cushioning and support systems enhance every step.",
        },
        {
            title: "Modern Aesthetics",
            desc: "Contemporary designs for active and casual lifestyles.",
        },
        {
            title: "Exceptional Comfort",
            desc: "Created to keep you comfortable all day long.",
        },
    ];

    return (
        <Layout>
            <main className="text-white">

                {/* Hero */}
                <section className="relative min-h-screen flex items-center px-5 md:px-12">

                    <img
                        src="/images/Collectionsimg.png"
                        alt="New Arrivals"
                        className="object-cover absolute inset-0 w-full h-full z-0"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent" />

                    <div className="relative max-w-2xl">
                        <p className="text-orange-500 uppercase tracking-widest mb-4">
                            Collections
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Curated For
                            <br />
                            Every Journey
                        </h1>

                        <p className="text-gray-400 text-lg leading-8 mb-8">
                            Explore exclusive collections crafted to match your
                            lifestyle, performance goals, and personal style.
                        </p>

                        <Link
                            href="/shop"
                            className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                        >
                            Shop All Collections
                        </Link>
                    </div>

                </section>

                {/* Collections */}
                <section className="px-5 md:px-12 py-24">

                    <div className="space-y-24">

                        {collections.map((item, index) => (
                            <div
                                key={item.title}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                                    }`}
                            >
                                <div className="relative h-[400px] rounded-3xl overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div>
                                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                        {item.title}
                                    </h2>

                                    <p className="text-gray-400 leading-8 mb-6">
                                        {item.description}
                                    </p>

                                    <div className="mb-8">
                                        <h4 className="font-semibold mb-4">
                                            Featured Products
                                        </h4>

                                        <ul className="space-y-2 text-gray-400">
                                            {item.products.map((product) => (
                                                <li key={product}>
                                                    • {product}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <button className="px-6 py-3 rounded-xl border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition">
                                        {item.button}
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>

                </section>

                {/* Seasonal */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="relative overflow-hidden rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8 md:p-16">

                        <img
                            src="/images/Collection.png"
                            alt="Seasonal Collection"
                            className="hidden md:block object-cover absolute right-0 bottom-0 w-52 h-auto md:w-[550px] md:h-96 z-0"
                        />
                        <div className="relative z-10 max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Seasonal Collection
                            </h2>

                            <p className="text-gray-400 leading-8 mb-8">
                                Fresh styles inspired by the latest trends and seasons.
                                Discover footwear designed to complement the current season.
                            </p>

                            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold">
                                View Seasonal Collection
                            </button>
                        </div>

                    </div>

                </section>

                {/* Features */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold">
                            Why Choose StrideX Collections?
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {features.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl bg-[#111111] border border-gray-800 p-8"
                            >
                                <h3 className="text-xl font-semibold mb-4">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </section>

                {/* CTA */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8 md:p-16 text-center">

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Find Your Perfect Collection
                        </h2>

                        <p className="text-gray-400 max-w-2xl mx-auto leading-8 mb-8">
                            No matter your destination or lifestyle, there is a
                            StrideX collection designed for you.
                        </p>

                        <h3 className="text-2xl md:text-3xl font-bold mb-8">
                            Move with Confidence.
                            <br />
                            Step Into Excellence.
                        </h3>

                        <Link
                            href="/shop"
                            className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                        >
                            Start Shopping
                        </Link>

                    </div>

                </section>

            </main>
        </Layout>
    );
}