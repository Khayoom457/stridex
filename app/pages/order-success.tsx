import Link from "next/link";
import Layout from "../components/Layout";

export default function OrderSuccessPage() {
    return (
        <Layout>
            <main className="px-5 md:px-12 py-20 text-white">

                <div className="max-w-2xl mx-auto text-center">

                    <div className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-8">
                        <span className="text-5xl">✓</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Order Successful!
                    </h1>

                    <p className="text-gray-400 text-lg mb-10">
                        Thank you for choosing StrideX.
                        Your order has been placed successfully and will be processed shortly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">

                        <Link
                            href="/shop"
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
                        >
                            Continue Shopping
                        </Link>

                        <Link
                            href="/"
                            className="px-8 py-3 rounded-xl border border-gray-700 hover:border-orange-500 transition"
                        >
                            Back Home
                        </Link>

                    </div>

                </div>

            </main>
        </Layout>
    );
}