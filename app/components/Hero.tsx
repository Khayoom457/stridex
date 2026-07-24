import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden">
            {/* Background Glow */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute left-0 top-0 z-0 w-full h-full object-cover"
            >
                <source src="/videos/HomeSection.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

            <div className="px-6 md:px-12 relative z-10 mt-10">

                {/* Left Content */}
                <div className="max-w-[700px] py-16">
                    <h1 className="text-white text-4xl sm:text-5xl lg:text-[75px] font-bold leading-tight">
                        Step Into Your <br />
                        <span className="bg-gradient-to-r from-orange-500 to-purple-700 bg-clip-text text-transparent text-4xl sm:text-5xl lg:text-[80px]">
                            Next Adventure
                        </span>
                    </h1>

                    <p className="mt-6 text-md md:text-xl text-gray-300 leading-relaxed">
                        Premium sneakers designed for comfort,
                        speed, and everyday confidence.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Link href="/shop"
                            className="inline-flex justify-center items-center px-16 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold hover:opacity-90 transition">
                            SHOP NOW
                        </Link>

                        <Link href="/collections"
                            className="inline-flex justify-center items-center px-8 py-4 border border-gray-400 text-white font-semibold rounded-xl hover:bg-white hover:text-black transition-all duration-300">
                            Explore Collection
                        </Link>
                    </div>

                    <div className="flex gap-9 pt-10">
                        <div className="hidden lg:block w-48 h-[1.5px] bg-white/50 bg-gradient-to-r from-orange-700 to-purple-900 mt-4"></div>
                        <div className="hidden lg:block w-48 h-[1.5px] bg-white/50 bg-gradient-to-r from-orange-700 to-purple-900 mt-4"></div>
                        <div className="hidden lg:block w-48 h-[1.5px] bg-white/50 bg-gradient-to-r from-orange-700 to-purple-900 mt-4"></div>
                    </div>

                    {/* Features */}
                    <div className="pt-12 flex flex-col md:flex-row gap-8 text-white z-20">
                        <div className="flex items-center gap-3.5">
                            <Image
                                src="/images/shipping-fast.svg"
                                alt="shipping"
                                width={50}
                                height={50}
                                priority
                            />
                            <div>
                                <h3 className="font-semibold mb-1">Free Shipping</h3>
                                <p className="text-sm text-gray-400">
                                    On orders over $75
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5">
                            <Image
                                src="/images/rotate-right.svg"
                                alt="shipping"
                                width={50}
                                height={50}
                                priority
                            />
                            <div>
                                <h3 className="font-semibold mb-1">30 Day Returns</h3>
                                <p className="text-sm text-gray-400">
                                    Easy & Hassle Free
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5">
                            <Image
                                src="/images/secured.svg"
                                alt="shipping"
                                width={50}
                                height={50}
                                priority
                            />
                            <div>
                                <h3 className="font-semibold mb-1">Secure Payment</h3>
                                <p className="text-sm text-gray-400">
                                    100% Protected
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}