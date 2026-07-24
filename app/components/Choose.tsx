import Image from "next/image";

export default function Choose() {

    const choose = [
        {
            id: "01",
            title: "Lightweight",
            description: "Design",
            icon: "/images/Choose1.png",
        },

        {
            id: "02",
            title: "Breathable",
            description: "Mesh Upper",
            icon: "/images/Choose2.png",
        },

        {
            id: "03",
            title: "Premium",
            description: "Materials",
            icon: "/images/Choose3.png",
        },

        {
            id: "04",
            title: "Durable",
            description: "Outsole",
            icon: "/images/Choose4.png",
        },
    ];

    return (
        <section className="px-5 md:px-12 py-20">
            <div className="relative z-0 rounded-3xl overflow-hidden border border-gray-700 p-8 md:p-12 bg-gradient-to-r from-orange-500/10 to-black">
                <Image
                    src="/images/Choose5.png"
                    alt="Choose"
                    width={800}
                    height={800}
                    className="object-cover absolute right-0 bottom-0"
                    priority
                />

                <div className="w-[460px]">
                    <h4 className="text-xl font-semibold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700 bg-clip-text text-transparent">
                        WHY CHOOSE STRIDEX?
                    </h4>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-4">
                        Comfort Meets <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-700 bg-clip-text text-transparent">Performance</span>
                    </h1>
                </div>

                <div className="flex flex-wrap gap-9 relative z-10 mt-8">
                    {choose.map((item) => (
                        <div key={item.id} className="bg-linear-90 from-orange-500/10 to-purple-700/10 backdrop-blur-sm w-37.5 p-5 rounded-2xl text-center border border-gray-500 hover:scale-105 transition-transform duration-300">
                            <Image
                                src={item.icon}
                                alt={item.title}
                                width={65}
                                height={65}
                                className="mx-auto"
                            />
                            <h3 className="text-lg font-semibold text-white mt-4">{item.title}</h3>
                            <p className="text-gray-300">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}