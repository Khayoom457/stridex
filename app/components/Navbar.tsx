"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);


    useEffect(() => {
        const updateCartCount = () => {

            console.log("Cart Updated");

            const cart = JSON.parse(
                localStorage.getItem("cart") || "[]"
            );

            setCartCount(cart.length);
        };

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        updateCartCount();

        window.addEventListener("cartUpdated", updateCartCount);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("cartUpdated", updateCartCount);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const menuItems = [
        { name: "HOME", href: "/" },
        { name: "SHOP", href: "/shop" },
        { name: "ABOUT", href: "/about" },
        { name: "NEW ARRIVALS", href: "/newarrivals" },
        { name: "COLLECTIONS", href: "/collections" },
        { name: "CONTACT", href: "/contact" },
    ];

    return (
        <nav
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled
                ? "bg-white/10 backdrop-blur-sm shadow-md text-black"
                : "bg-transparent text-white"
                }`}
        >
            <div className="flex justify-between items-center px-6 md:px-12 py-6">

                {/* Logo */}
                <Link href="/">
                    <Image
                        src="/images/Logo.png"
                        alt="Logo"
                        width={120}
                        height={100}
                        className="h-12 w-auto"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`transition ${pathname === item.href
                                ? "text-orange-500"
                                : isScrolled
                                    ? "text-white hover:text-orange-500"
                                    : "text-white hover:text-orange-400"
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop Icons */}
                <div className="hidden md:flex items-center gap-6">

                    <Link href="/search">
                        <Image
                            src="/images/search.svg"
                            alt="Search"
                            width={24}
                            height={24}
                            className="cursor-pointer"
                        />
                    </Link>

                    <Link href="/account">
                        <Image
                            src="/images/user.svg"
                            alt="User"
                            width={24}
                            height={24}
                            className="cursor-pointer"
                        />
                    </Link>

                    <Link
                        href="/cart"
                        className="relative"
                    >
                        <Image
                            src="/images/cart.svg"
                            alt="Cart"
                            width={24}
                            height={24}
                            className="cursor-pointer"
                        />

                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <X size={28} />
                    ) : (
                        <Menu size={28} />
                    )}
                </button>

            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-800">

                    <div className="flex flex-col p-6 gap-5">

                        {menuItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() =>
                                    setIsOpen(false)
                                }
                                className={`transition ${pathname === item.href
                                    ? "text-orange-500"
                                    : "text-white hover:text-orange-400"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <div className="flex gap-6 pt-4 border-t border-gray-800">

                            <Link href="/search">
                                <Image
                                    src="/images/search.svg"
                                    alt="Search"
                                    width={24}
                                    height={24}
                                />
                            </Link>

                            <Link href="/account">
                                <Image
                                    src="/images/user.svg"
                                    alt="User"
                                    width={24}
                                    height={24}
                                />
                            </Link>

                            <Link
                                href="/cart"
                                className="relative"
                            >
                                <Image
                                    src="/images/cart.svg"
                                    alt="Cart"
                                    width={24}
                                    height={24}
                                />

                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                        </div>

                    </div>

                </div>
            )}
        </nav>
    );
}