import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="px-75 py-20 space-y-30">
            <div className="flex justify-between">
                <div className="space-y-6">
                    <p className="font-black text-xl">About us</p>
                    <div className="space-y-4 text-gray-600">
                        <p>At Garderobe, we connect readers with  stories that<br /> inspire, entertain, and enlighten. From  timeless<br /> classics to modern bestsellers, our shelves  are<br /> filled with books for every taste.</p>
                        <p>We’re passionate about building a community of book <br /> lovers and making reading accessible, enjoyable, and <br /> rewarding for all.</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <p className="font-black text-2xl">Account</p>
                    <div className="text-gray-600 text-md space-y-1">
                        <p>My Account</p>
                        <p>My Wishlist</p>
                        <p>My Cart</p>
                        <p>Sign in</p>
                        <p>Check out</p> 
                    </div>
                </div>
                <div className="space-y-6">
                    <p className="font-black text-2xl">Shipping</p>
                    <div className="text-gray-600 text-md space-y-1">
                        <p>New Products</p>
                        <p>Best Sellers</p>
                        <p>Manufacturers</p>
                        <p>Suppliers</p>
                        <p>Specials</p>   
                    </div>
                </div>
                <div className="space-y-6">
                    <p className="font-black text-2xl">Contact Us</p>
                    <div className="space-y-5 text-gray-600">
                        <div>
                            <p><span className="font-black">Phone:</span> (+213) 656 39 96 80</p>
                            <p><span className="font-black">Fax:</span> (+63) 555 0100</p>
                        </div>
                        <div>
                            <p>New York,</p>
                            <p>96th Street, NY 10129</p>
                        </div>
                    </div>
                </div>
            </div>
            <Link href={"/"} className="flex justify-center">
                <Image
                    height={100}
                    width={200}
                    alt="Logo"
                    src="/logo-dark.svg"
                />
            </Link>
            <p className="text-gray-600 text-center">Copyright © 2025 - WordPress Theme by CreativeThemes</p>
        </footer>
    )
}