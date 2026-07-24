import Layout from "../components/Layout";

import {
    Mail,
    Phone,
    MapPin
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

export default function ContactPage() {
    const faqs = [
        {
            question: "How can I track my order?",
            answer:
                "Once your order ships, you'll receive a tracking number via email.",
        },
        {
            question: "What is your return policy?",
            answer:
                "We offer hassle-free returns within 30 days of delivery.",
        },
        {
            question: "Do you ship internationally?",
            answer:
                "Yes, StrideX ships to select countries worldwide.",
        },
        {
            question: "How can I contact customer support?",
            answer:
                "You can reach us via email, phone, or the contact form on this page.",
        },
    ];

    return (
        <Layout>
            <main className="text-white">

                {/* Hero */}
                <section className="px-5 md:px-12 py-24 text-center">
                    <p className="text-orange-500 uppercase tracking-widest mb-4">
                        Contact Us
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        We'd Love To Hear From You
                    </h1>

                    <p className="text-gray-400 max-w-3xl mx-auto leading-8">
                        Whether you have a question about an order, need help
                        finding the perfect pair, or simply want to learn more
                        about StrideX, our team is here to help.
                    </p>
                </section>

                {/* Contact Info */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="grid md:grid-cols-3 gap-6">

                        <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8">
                            <Mail className="text-orange-500 mb-4" size={28} />
                            <h3 className="font-semibold text-xl mb-3">Email</h3>
                            <p className="text-gray-400">
                                support@stridex.com
                            </p>
                        </div>

                        <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8">
                            <Phone className="text-orange-500 mb-4" size={28} />
                            <h3 className="font-semibold text-xl mb-3">Phone</h3>
                            <p className="text-gray-400">
                                +1 (000) 123-4567
                            </p>
                        </div>

                        <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8">
                            <MapPin className="text-orange-500 mb-4" size={28} />
                            <h3 className="font-semibold text-xl mb-3">
                                Headquarters
                            </h3>
                            <p className="text-gray-400">
                                New York, United States
                            </p>
                        </div>

                    </div>
                </section>

                {/* Form */}
                <section className="px-5 md:px-12 pb-24">
                    <div className="grid lg:grid-cols-2 gap-10">

                        <div className="rounded-3xl border border-gray-800 bg-[#111111] p-8">

                            <h2 className="text-3xl font-bold mb-8">
                                Send Us A Message
                            </h2>

                            <form className="space-y-5">

                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full h-14 rounded-xl bg-black border border-gray-700 px-4 outline-none"
                                />

                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full h-14 rounded-xl bg-black border border-gray-700 px-4 outline-none"
                                />

                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full h-14 rounded-xl bg-black border border-gray-700 px-4 outline-none"
                                />

                                <textarea
                                    rows={6}
                                    placeholder="Message"
                                    className="w-full rounded-xl bg-black border border-gray-700 p-4 outline-none"
                                />

                                <button
                                    type="submit"
                                    className="w-full h-14 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 font-semibold"
                                >
                                    Send Message
                                </button>

                            </form>
                        </div>

                        <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-8">

                            <h2 className="text-3xl font-bold mb-6">
                                Customer Support
                            </h2>

                            <div className="space-y-4 text-gray-400">

                                <p>
                                    Monday – Friday:
                                    <br />
                                    9:00 AM – 6:00 PM
                                </p>

                                <p>
                                    Saturday:
                                    <br />
                                    10:00 AM – 4:00 PM
                                </p>

                                <p>
                                    Sunday:
                                    <br />
                                    Closed
                                </p>

                            </div>

                            <div className="mt-10">
                                <h3 className="text-xl font-semibold mb-4">
                                    Visit Us
                                </h3>

                                <p className="text-gray-400 leading-8">
                                    123 Innovation Street
                                    <br />
                                    New York, NY 10001
                                    <br />
                                    United States
                                </p>
                            </div>

                        </div>

                    </div>
                </section>

                {/* FAQ */}
                <section className="px-5 md:px-12 pb-24">

                    <h2 className="text-4xl font-bold text-center mb-12">
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-5 max-w-4xl mx-auto">

                        {faqs.map((faq) => (
                            <div
                                key={faq.question}
                                className="bg-[#111111] border border-gray-800 rounded-2xl p-6"
                            >
                                <h3 className="font-semibold text-lg mb-3">
                                    {faq.question}
                                </h3>

                                <p className="text-gray-400">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}

                    </div>

                </section>

                {/* Social */}
                <section className="px-5 md:px-12 pb-24 text-center">

                    <h2 className="text-4xl font-bold mb-6">
                        Follow StrideX
                    </h2>

                    <p className="text-gray-400 mb-10">
                        Stay connected for new releases,
                        exclusive offers and updates.
                    </p>

                    <div className="flex justify-center gap-6">

                        <FaInstagram size={28} />
                        <FaFacebookF size={28} />
                        <FaTwitter size={28} />
                        <FaYoutube size={28} />

                    </div>

                </section>

                {/* CTA */}
                <section className="px-5 md:px-12 pb-24">

                    <div className="rounded-3xl border border-orange-700 bg-linear-120 from-[#fa3a00]/15 via-[#000000] to-[#8400ff]/15 p-10 md:p-16 text-center">

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Need Immediate Assistance?
                        </h2>

                        <p className="text-gray-400 max-w-3xl mx-auto leading-8 mb-8">
                            Our support team is committed to providing fast and
                            helpful service. Reach out anytime and we'll do our
                            best to assist you.
                        </p>

                        <h3 className="text-2xl md:text-3xl font-bold">
                            Step Into Excellence.
                            <br />
                            Step Into StrideX.
                        </h3>

                    </div>

                </section>

            </main>
        </Layout>
    );
}