import Layout from "../components/Layout";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <Layout>
            <main className="text-white">

                {/* Hero Section */}
                <section className="relative min-h-screen flex items-center px-5 md:px-12 overflow-hidden">

                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute left-0 top-0 z-0 w-full h-full object-cover"
                    >
                        <source src="/videos/AboutSection.mp4" type="video/mp4" />
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent" />

                    <div className="relative z-10 max-w-3xl">
                        <p className="text-orange-500 font-semibold tracking-[0.2em] uppercase mb-4">
                            About StrideX
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Every Step
                            <br />
                            Tells A Story
                        </h1>

                        <p className="text-gray-300 text-lg leading-8 max-w-2xl mb-8">
                            StrideX was built on a simple belief: great footwear
                            should empower movement without sacrificing style.
                            We create shoes that blend innovative performance
                            technology with modern design.
                        </p>

                        <Link
                            href="/shop"
                            className="inline-flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold hover:opacity-90 transition"
                        >
                            Explore Collection
                        </Link>
                    </div>
                </section>

                {/* Journey Section */}
                <section className="px-5 md:px-12 py-24">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        <div className="relative rounded-3xl overflow-hidden">
                            <Image
                                src="/images/AboutImg.png"
                                alt="Our Story"
                                width={600}
                                height={400}
                                priority
                                className="object-cover"
                            />
                        </div>

                        <div>
                            <p className="text-orange-500 uppercase tracking-wider mb-3">
                                Our Journey
                            </p>

                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Built For Movement
                            </h2>

                            <p className="text-gray-400 leading-8 mb-6">
                                What started as a vision to redefine everyday
                                footwear has grown into a brand focused on comfort,
                                performance, and innovation.
                            </p>

                            <p className="text-gray-400 leading-8">
                                We saw a gap between athletic performance shoes and
                                stylish everyday sneakers. StrideX was created to
                                bridge that gap—offering footwear that performs
                                exceptionally while looking effortlessly modern.
                            </p>
                        </div>

                    </div>
                </section>

                {/* Stats */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            { value: "50K+", label: "Happy Customers" },
                            { value: "100+", label: "Premium Products" },
                            { value: "25+", label: "Countries Reached" },
                            { value: "98%", label: "Customer Satisfaction" },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-gray-800 bg-[#111111] p-8 text-center"
                            >
                                <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                                    {item.value}
                                </h3>

                                <p className="text-gray-400 mt-3">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Performance */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold">
                            Designed For Performance
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            {
                                title: "Lightweight Comfort",
                                desc: "Advanced materials reduce weight while maximizing comfort."
                            },
                            {
                                title: "Responsive Cushioning",
                                desc: "Enhanced support and shock absorption."
                            },
                            {
                                title: "Breathable Design",
                                desc: "Premium mesh keeps your feet cool."
                            },
                            {
                                title: "Long-Lasting Durability",
                                desc: "Built for everyday wear and demanding activity."
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-gray-800 bg-[#111111] p-6"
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

                {/* Mission & Vision */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="grid lg:grid-cols-2 gap-8">

                        <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8">
                            <h3 className="text-3xl font-bold mb-4">
                                Our Mission
                            </h3>

                            <p className="text-gray-400 leading-8">
                                To inspire confidence through footwear that combines
                                performance, comfort, and contemporary design.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8">
                            <h3 className="text-3xl font-bold mb-4">
                                Our Vision
                            </h3>

                            <p className="text-gray-400 leading-8">
                                To become a globally recognized footwear brand that
                                empowers people to move freely and pursue their goals.
                            </p>
                        </div>

                    </div>
                </section>

                {/* Core Values */}
                <section className="px-5 md:px-12 pb-24">
                    <h2 className="text-4xl font-bold text-center mb-12">
                        Core Values
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            "Innovation",
                            "Quality",
                            "Authenticity",
                            "Sustainability",
                        ].map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-gray-800 bg-[#111111] p-8 text-center"
                            >
                                <h3 className="font-semibold text-xl">
                                    {item}
                                </h3>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-10 md:p-16 text-center">

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Join The Movement
                        </h2>

                        <p className="text-gray-400 max-w-3xl mx-auto leading-8 mb-8">
                            Become part of a community that believes in moving
                            forward, pushing boundaries, and embracing every
                            opportunity.
                        </p>

                        <h3 className="text-2xl md:text-3xl font-bold mb-8">
                            Step Into Excellence.
                            <br />
                            Step Into StrideX.
                        </h3>

                        <Link
                            href="/shop"
                            className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                        >
                            Shop Collection
                        </Link>

                    </div>
                </section>

            </main>
        </Layout>
    );
}