import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="px-5 md:px-12 py-16 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

                {/* Brand */}
                <div>
                    <img
                        src="/images/Logo.png"
                        alt="StrideX"
                        className="h-12 mb-6"
                    />

                    <p className="text-gray-400 leading-8 max-w-xs">
                        StrideX is built for those who move with purpose.
                        Premium sneakers. Unmatched comfort. Limitless
                        performance.
                    </p>

                    <div className="flex gap-4 mt-8">
                        <FaInstagram
                            size={20}
                            className="text-gray-300 hover:text-white cursor-pointer"
                        />
                        <FaFacebookF
                            size={20}
                            className="text-gray-300 hover:text-white cursor-pointer"
                        />
                        <FaTwitter
                            size={20}
                            className="text-gray-300 hover:text-white cursor-pointer"
                        />
                        <FaYoutube
                            size={20}
                            className="text-gray-300 hover:text-white cursor-pointer"
                        />
                    </div>
                </div>

                {/* Shop */}
                <div>
                    <h3 className="font-bold text-xl mb-6">SHOP</h3>

                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="#">All Products</Link></li>
                        <li><Link href="#">Men</Link></li>
                        <li><Link href="#">Women</Link></li>
                        <li><Link href="#">New Arrivals</Link></li>
                        <li><Link href="#">Best Sellers</Link></li>
                        <li><Link href="#">Sale</Link></li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-bold text-xl mb-6">COMPANY</h3>

                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="#">About Us</Link></li>
                        <li><Link href="#">Our Story</Link></li>
                        <li><Link href="#">Careers</Link></li>
                        <li><Link href="#">Sustainability</Link></li>
                        <li><Link href="#">Blog</Link></li>
                        <li><Link href="#">Press</Link></li>
                    </ul>
                </div>

                {/* Help */}
                <div>
                    <h3 className="font-bold text-xl mb-6">HELP</h3>

                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="#">FAQ</Link></li>
                        <li><Link href="#">Shipping & Delivery</Link></li>
                        <li><Link href="#">Returns & Exchanges</Link></li>
                        <li><Link href="#">Track Order</Link></li>
                        <li><Link href="#">Size Guide</Link></li>
                        <li><Link href="#">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-bold text-xl mb-6">CONTACT US</h3>

                    <div className="space-y-5 text-gray-400">
                        <div className="flex items-center gap-3">
                            <Mail size={18} />
                            <span>support@stridex.com</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <Phone size={18} />
                            <span>+91 0123456789</span>
                        </div>

                        <div className="flex items-start gap-3">
                            <MapPin size={18} className="mt-1" />
                            <span>
                                123 StrideX Street,
                                <br />
                                Kochi, INDIA
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="h-px bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 mt-12" />

            {/* Bottom Links */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-gray-400 text-sm mt-6">
                <p>2025 StrideX. All rights reserved.</p>

                <Link href="#">Privacy Policy</Link>

                <Link href="#">Terms & Conditions</Link>
            </div>
        </footer>
    );
}