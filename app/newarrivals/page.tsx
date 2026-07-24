import Layout from "../components/Layout";
import Link from "next/link";
import Image from "next/image";

export default function NewArrivalsPage() {
    const products = [
        {
            id: 1,
            name: "Aero Runner X Pro",
            price: "$129.99",
            image: "/images/arrival1.jpg",
        },
        {
            id: 2,
            name: "Urban Motion",
            price: "$109.99",
            image: "/images/arrival2.jpg",
        },
        {
            id: 3,
            name: "Velocity Edge",
            price: "$139.99",
            image: "/images/arrival3.jpg",
        },
        {
            id: 4,
            name: "Cloud Flex",
            price: "$119.99",
            image: "/images/arrival4.jpg",
        },
        {
            id: 5,
            name: "Stride Elite V2",
            price: "$149.99",
            image: "/images/arrival1.jpg",
        },
        {
            id: 6,
            name: "Motion Max",
            price: "$124.99",
            image: "/images/arrival2.jpg",
        },
    ];

    const features = [
        {
            title: "Latest Innovation",
            desc: "Updated materials and performance-focused technology.",
        },
        {
            title: "Modern Design",
            desc: "Contemporary styles for active and casual lifestyles.",
        },
        {
            title: "Premium Comfort",
            desc: "Advanced cushioning systems for all-day support.",
        },
        {
            title: "Built For Movement",
            desc: "Engineered for people who never stop exploring.",
        },
    ];

    const trending = [
        "Lightweight Running Shoes",
        "Everyday Lifestyle Sneakers",
        "Performance Trainers",
        "Limited Edition Releases",
    ];

    return (
        <Layout>
            <main className="text-white">

                {/* Hero */}
                <section className="relative min-h-screen flex items-center px-5 md:px-12 overflow-hidden">

                    <img
                        src="/images/arrivalhero.png"
                        alt="New Arrivals"
                        className="object-cover absolute inset-0 w-full h-full z-0"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-transparent" />

                    <div className="relative z-10 max-w-3xl">
                        <p className="text-orange-500 uppercase tracking-widest mb-4">
                            New Arrivals
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Fresh Styles.
                            <br />
                            New Performance.
                        </h1>

                        <p className="text-gray-300 text-lg leading-8 mb-8">
                            Discover the latest additions to the StrideX collection.
                            Designed with cutting-edge comfort technology, premium
                            materials, and modern aesthetics.
                        </p>

                        <Link
                            href="/shop"
                            className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                        >
                            Shop All New Arrivals
                        </Link>
                    </div>
                </section>

                {/* Products */}
                <section className="px-5 md:px-12 py-24">

                    <div className="mb-12">
                        <h2 className="text-4xl font-bold">
                            Just Dropped
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden group"
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        width={500}
                                        height={400}
                                        className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                    />
                                </div>

                                <div className="p-5">
                                    <h3 className="text-xl font-semibold">
                                        {product.name}
                                    </h3>

                                    <p className="text-orange-500 font-bold mt-3">
                                        {product.price}
                                    </p>

                                    <div className="flex gap-3 mt-5">
                                        <button className="flex-1 border border-gray-700 rounded-lg py-3 hover:border-orange-500 transition">
                                            Details
                                        </button>

                                        <button className="flex-1 rounded-lg py-3 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                                            Add Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </section>

                {/* Features */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold">
                            Why You'll Love Our New Arrivals
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-gray-800 bg-[#111111] p-8"
                            >
                                <h3 className="text-xl font-semibold mb-4">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-400">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </section>

                {/* Trending */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8 md:p-16">

                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold mb-4">
                                Trending Right Now
                            </h2>

                            <p className="text-gray-400 max-w-2xl mx-auto">
                                Explore the most popular new releases loved by
                                the StrideX community.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

                            {trending.map((item) => (
                                <div
                                    key={item}
                                    className="bg-black/40 border border-gray-800 rounded-2xl p-6 text-center"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div className="text-center">
                            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold">
                                Explore Trending Products
                            </button>
                        </div>

                    </div>

                </section>

                {/* CTA */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8 md:p-16 text-center">

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Stay Ahead Of The Drop
                        </h2>

                        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                            Be the first to know about upcoming releases,
                            exclusive launches, and limited-edition collections.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                        >
                            Subscribe For Updates
                        </Link>

                    </div>

                </section>

            </main>
        </Layout>
    );
}