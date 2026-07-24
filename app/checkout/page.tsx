"use client";

import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {

    const [cartItems, setCartItems] = useState<any[]>([]);

    useEffect(() => {
        const items = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCartItems(items);
    }, []);

    const subtotal = cartItems.reduce(
        (sum, item) =>
            sum + Number(item.price.replace("$", "")),
        0
    );

    const shipping =
        cartItems.length > 0 && subtotal < 200 ? 10 : 0;

    const total = subtotal + shipping;

    const router = useRouter();

    const placeOrder = () => {
        localStorage.removeItem("cart");
        router.push("/order-success");
    };

    return (
        <Layout>
            <main className="px-5 md:px-12 py-16 text-white">

                <h1 className="text-4xl font-bold mb-10">
                    Checkout
                </h1>

                <form className="grid lg:grid-cols-2 gap-8">

                    {/* Customer Details */}
                    <div className="space-y-5">

                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-gray-700"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-gray-700"
                        />

                        <input
                            type="text"
                            placeholder="Phone Number"
                            className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-gray-700"
                        />

                        <textarea
                            placeholder="Shipping Address"
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-gray-700"
                        />
                    </div>

                    {/* Order Summary */}
                    <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 h-fit">

                        <h2 className="text-2xl font-bold mb-6">
                            Order Summary
                        </h2>

                        <div className="space-y-4">
                            {cartItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between"
                                >
                                    <span>{item.name}</span>
                                    <span>{item.price}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-700 mt-6 pt-4 space-y-3">

                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>
                                    ${subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>
                                    ${shipping.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between text-lg font-bold text-orange-500">
                                <span>Total</span>
                                <span>
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                        </div>

                        <button
                            type="submit"
                            onClick={placeOrder}
                            disabled={cartItems.length === 0}
                            className={`w-full mt-6 py-3 rounded-xl font-semibold transition
                            ${cartItems.length === 0
                                    ? "bg-gray-700 cursor-not-allowed"
                                    : "bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:opacity-90"
                                }`}
                        >
                            {cartItems.length === 0
                                ? "Cart Empty"
                                : "Place Order"}
                        </button>

                    </div>

                </form>

            </main>
        </Layout>
    );
}