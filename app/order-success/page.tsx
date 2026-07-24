import Link from "next/link";

export default function OrderSuccessPage() {
    return (
        <main className="min-h-screen flex items-center justify-center text-white">
            <div className="text-center">
                <h1 className="text-5xl font-bold mb-4">
                    Order Successful!
                </h1>

                <p className="text-gray-400 mb-8">
                    Thank you for shopping with StrideX.
                </p>

                <Link
                    href="/shop"
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
                >
                    Continue Shopping
                </Link>
            </div>
        </main>
    );
}