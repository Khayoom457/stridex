"use client";

import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import Link from "next/link";

export default function CartPage() {

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCartItems(items);
    }, []);

    const removeItem = (cartId: number) => {
        const updated = cartItems.filter(
            (item: any) => item.cartId !== cartId
        );

        setCartItems(updated);

        localStorage.setItem(
            "cart",
            JSON.stringify(updated)
        );

        window.dispatchEvent(new Event("cartUpdated"));
    };

    const subtotal = cartItems.reduce(
        (sum: number, item: any) =>
            sum + Number(item.price.replace("$", "")),
        0
    );

    const shipping = cartItems.length > 0 ? 10 : 0;
    const total = subtotal + shipping;


    return (
        <Layout>
            <main className="px-5 md:px-12 py-16 text-white">

                <h1 className="text-4xl font-bold mb-10">
                    Shopping Cart
                </h1>

                <div className="grid lg:grid-cols-[1fr_350px] gap-8">

                    <div className="space-y-5">
                        {cartItems.map((item: any, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                className="bg-[#111111] border border-gray-800 rounded-2xl p-5 flex items-center gap-5"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-28 h-28 object-cover rounded-xl"
                                />

                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold">
                                        {item.name}
                                    </h3>

                                    <p className="text-orange-500 mt-2">
                                        {item.price}
                                    </p>
                                </div>

                                <button
                                    onClick={() => removeItem(item.cartId)}
                                    className="text-red-500 hover:text-red-400 cursor-pointer"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 h-fit sticky top-24">

                        <h2 className="text-2xl font-bold mb-6">
                            Order Summary
                        </h2>

                        <div className="space-y-4">

                            <div className="flex justify-between text-gray-400">
                                <span>Items ({cartItems.length})</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span>
                                    {shipping === 0
                                        ? "Free"
                                        : `$${shipping.toFixed(2)}`}
                                </span>
                            </div>

                            <div className="flex justify-between text-gray-400">
                                <span>Tax</span>
                                <span>$0.00</span>
                            </div>

                            <div className="border-t border-gray-700 pt-4 flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span className="text-orange-500">
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                        </div>

                        {cartItems.length === 0 ? (
                            <button
                                disabled
                                className="w-full mt-6 py-3 rounded-xl bg-gray-700 cursor-not-allowed"
                            >
                                Cart is Empty
                            </button>
                        ) : (
                            <Link
                                href="/checkout"
                                className="w-full block text-center mt-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:opacity-90 transition"
                            >
                                Proceed to Checkout
                            </Link>
                        )}

                    </div>

                </div>

            </main>
        </Layout>
    );
}