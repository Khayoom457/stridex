import { Star, Quote } from "lucide-react";

export default function Testimonials() {
    const testimonials = [
        {
            name: "James T",
            role: "Verified Buyer",
            image: "/images/user1.jpg",
            text: "The most comfortable sneakers I've ever owned. Perfect for workouts and everyday wear.",
        },
        {
            name: "Sarah M",
            role: "Verified Buyer",
            image: "/images/user2.jpg",
            text: "Excellent quality and stylish design. StrideX is now my go-to brand!",
        },
        {
            name: "David R",
            role: "Verified Buyer",
            image: "/images/user3.jpg",
            text: "Great fit, lightweight feel and outstanding support. Highly recommended!",
        },
    ];

    return (
        <section className="px-5 md:px-12 py-20">
            <div className="grid lg:grid-cols-4 gap-0 rounded-2xl overflow-hidden">

                {/* Testimonial Cards */}
                <div className="lg:col-span-3 grid md:grid-cols-3 gap-5">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-linear-50 from-[#000000] to-[#1D1D1D] border border-purple-700/70 p-6 flex flex-col justify-between rounded-2xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            fill="#FACC15"
                                            className="text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <div className="flex justify-end">
                                    <Quote
                                        size={32}
                                        className="text-gray-600"
                                    />
                                </div>
                            </div>

                            <p className="text-gray-300 leading-relaxed text-[16px]">
                                "{item.text}"
                            </p>

                            <div className="h-px bg-gradient-to-r from-orange-500 to-purple-700 mt-8" />

                            <div className="flex items-center gap-3 mt-6">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />

                                <div>
                                    <h4 className="text-white font-semibold">
                                        {item.name}
                                    </h4>

                                    <p className="text-gray-400 text-sm flex items-center gap-1">
                                        <span className="w-2 h-2 bg-purple-600 rounded-full" />
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Image */}
                <div className="relative h-[250px] md:h-[350px]">
                    <img
                        src="/images/testimonial.jpg"
                        alt="Sneaker"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 lg:bg-gradient-to-r bg-gradient-to-b from-black via-transparent to-transparent" />
                </div>
            </div>
        </section>
    );
}