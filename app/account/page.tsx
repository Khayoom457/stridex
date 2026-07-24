"use client";

import Layout from "../components/Layout";

export default function AccountPage() {
    return (
        <Layout>
            <main className="px-5 md:px-12 py-16 text-white">
                <h1 className="text-4xl font-bold mb-10">
                    My Account
                </h1>

                <div className="grid lg:grid-cols-[300px_1fr] gap-8">

                    {/* Sidebar */}
                    <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
                        <div className="text-center">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 mx-auto mb-4"></div>

                            <h2 className="text-xl font-semibold">
                                Abdul Khayoom
                            </h2>

                            <p className="text-gray-400 text-sm">
                                abdul@example.com
                            </p>
                        </div>

                        <div className="mt-8 space-y-3">
                            <button className="w-full text-left py-3 px-4 rounded-xl bg-orange-500">
                                Profile
                            </button>

                            <button className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#1a1a1a]">
                                Orders
                            </button>

                            <button className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#1a1a1a]">
                                Wishlist
                            </button>

                            <button className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#1a1a1a]">
                                Addresses
                            </button>

                            <button className="w-full text-left py-3 px-4 rounded-xl text-red-500 hover:bg-[#1a1a1a]">
                                Logout
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
                        <h2 className="text-2xl font-bold mb-6">
                            Profile Information
                        </h2>

                        <div className="grid md:grid-cols-2 gap-6">

                            <div>
                                <label className="text-gray-400 text-sm">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value="Abdul Khayoom"
                                    readOnly
                                    className="w-full mt-2 px-4 py-3 rounded-xl bg-black border border-gray-700"
                                />
                            </div>

                            <div>
                                <label className="text-gray-400 text-sm">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    value="abdul@example.com"
                                    readOnly
                                    className="w-full mt-2 px-4 py-3 rounded-xl bg-black border border-gray-700"
                                />
                            </div>

                        </div>
                    </div>

                </div>
            </main>
        </Layout>
    );
}