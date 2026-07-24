import { Mail, ArrowRight } from "lucide-react";

export default function Newsletter() {
    return (
        <section className="px-5 md:px-12 py-20">
            <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-6 sm:p-8 md:p-16">
                <div className="grid lg:grid-cols-2 gap-10 items-center">

                    {/* Left */}
                    <div>
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

                            <div className="w-16 h-16 rounded-full border border-orange-500 flex items-center justify-center shrink-0">
                                <Mail className="w-8 h-8 text-white" />
                            </div>

                            <div className="text-center sm:text-left">
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                                    GET{" "}
                                    <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                                        10% OFF
                                    </span>
                                    <br />
                                    YOUR FIRST ORDER
                                </h2>

                                <p className="text-gray-400 mt-4 max-w-md mx-auto sm:mx-0">
                                    Join the StrideX community and be the first to
                                    know about new drops, exclusive offers and more.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Right */}
                    <div>

                        <div className="flex rounded-xl border border-gray-600 overflow-hidden">

                            <div className="flex items-center gap-3 px-4 bg-black flex-1 h-14">
                                <Mail size={18} className="text-gray-400" />

                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="bg-transparent outline-none text-white placeholder:text-gray-500 w-full"
                                />
                            </div>

                            <button className="w-[160px] md:w-[180px] h-14 px-8 font-semibold text-white bg-linear-120 from-orange-500 via-pink-500 to-purple-600 flex items-center justify-center gap-2">
                                SUBSCRIBE
                                <ArrowRight size={18} />
                            </button>

                        </div>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-5 text-sm text-gray-400">
                            <span>🟠 10% Welcome Discount</span>
                            <span>🟠 Early Access</span>
                            <span>🟠 Members Only Offers</span>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}