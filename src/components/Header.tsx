"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation";
import { BiSearch, BiShoppingBag } from "react-icons/bi"
import { MdAccountCircle } from "react-icons/md"
import { NavLink } from "../../types";
import { navLinks } from "../../constants";

export default function Header() {
    const path = usePathname();
    
    return (
        <header className="flex items-center justify-between sticky top-0 z-50 bg-white py-8 px-75">
            <Link href={"/"}>
                <Image
                    height={100}
                    width={200}
                    alt="Logo"
                    src="/logo-dark.svg"
                />
            </Link>
            <nav className="space-x-10">
                {navLinks.map((element: NavLink, index: number) =>
                    <Link
                        href={element.path} 
                        key={index} 
                        className={`underline-offset-0 hover:underline ${path === element.path ? "decoration-red-500 text-black underline underline-offset-4" : "decoration-white text-gray-600"} hover:decoration-red-500 decoration-4 hover:underline-offset-4 hover:text-black transition-colors`}
                    >
                        {element.name}
                    </Link>
                )}
            </nav>
            <div className="flex items-center space-x-8 text-gray-600">
                <BiSearch size={25} className="hover:text-red-600 transition-colors hover:cursor-pointer"/>
                <MdAccountCircle size={25} className="hover:text-red-600 transition-colors hover:cursor-pointer"/>
                <BiShoppingBag size={25} className="hover:text-red-600 transition-colors hover:cursor-pointer"/>
            </div>
        </header>
    )
}