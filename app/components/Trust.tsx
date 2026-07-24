
export default function Trust() {

    const trust = [
        {
            icons: "/images/shipping-fast.svg",
            title: "FREE SHIPPING",
            description: "On all orders over $75"
        },

        {
            icons: "/images/secured.svg",
            title: "QUALITY GUARANTEE",
            description: "30-day money-back promise"
        },

        {
            icons: "/images/support.svg",
            title: "24/7 SUPPORT",
            description: "Here to help anytime"
        },

        {
            icons: "/images/secure-outline.svg",
            title: "SECURE PAYMENT",
            description: "100% protected checkout"
        },
    ]

    return (
        <section className="px-5 md:px-12 pb-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {trust.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 border border-[#5B5B5B] p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                        <img src={item.icons} alt={item.title} className="w-12 h-12" />
                        <div>
                            <h3 className="text-lg font-semibold">{item.title}</h3>
                            <p className="text-gray-400">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}